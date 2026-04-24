from fastapi import FastAPI, BackgroundTasks, HTTPException
from pydantic import BaseModel
import os
from typing import List

from pipeline.preprocess import download_images, preprocess_images
from pipeline.reconstruct import run_colmap
from pipeline.mesh import run_poisson_reconstruction, upload_result
import httpx

app = FastAPI(title="3D Reconstruction AI Service")

class ProcessRequest(BaseModel):
    modelId: str
    imageKeys: List[str]

async def process_3d_pipeline(model_id: str, image_keys: List[str]):
    try:
        print(f"[{model_id}] Starting processing of {len(image_keys)} images...")
        
        workspace = os.path.join("workspace", model_id)
        raw_images_folder = os.path.join(workspace, "raw")
        optim_images_folder = os.path.join(workspace, "optim")
        stl_out = os.path.join(workspace, "model.stl")
        
        # 1. Download
        bucket = os.getenv("S3_BUCKET_NAME", "models")
        paths = download_images(bucket, image_keys, raw_images_folder)
        
        # 2. Preprocess
        optim_paths = preprocess_images(paths, optim_images_folder)
        
        # 3. Reconstruct
        ply_out = run_colmap(workspace, optim_images_folder)
        
        # 4. Mesh
        run_poisson_reconstruction(ply_out, stl_out)
        
        # 5. Upload
        stl_key = f"{model_id}/output/model.stl"
        upload_result(bucket, stl_key, stl_out)
        
        print(f"[{model_id}] Processing completed.")
        
        # Notify Node Gateway (If we had a webhook)
        # Using a standard Node URL we can assume is there for status updates or just hit DB directly
        # For microservices, we could use a webhook endpoint back to API Gateway, let's mock it:
        # async with httpx.AsyncClient() as client:
        #    await client.post("http://localhost:3000/models/webhook/status", json={"modelId": model_id, "status": "COMPLETED"})
        
    except Exception as e:
        print(f"[{model_id}] Pipeline failed: {str(e)}")

@app.post("/api/process")
async def start_processing(req: ProcessRequest, background_tasks: BackgroundTasks):
    background_tasks.add_task(process_3d_pipeline, req.modelId, req.imageKeys)
    return {"status": "started", "modelId": req.modelId}

@app.get("/health")
def health_check():
    return {"status": "ok"}
