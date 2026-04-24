import cv2
import os
import boto3

def download_images(bucket: str, keys: list, destination_folder: str):
    s3 = boto3.client('s3', 
                      endpoint_url=os.getenv('S3_ENDPOINT', 'http://localhost:9000'),
                      aws_access_key_id=os.getenv('S3_ACCESS_KEY', 'minioadmin'),
                      aws_secret_access_key=os.getenv('S3_SECRET_KEY', 'minioadminpassword'))
    
    os.makedirs(destination_folder, exist_ok=True)
    paths = []
    for key in keys:
        filename = key.split('/')[-1]
        local_path = os.path.join(destination_folder, filename)
        s3.download_file(bucket, key, local_path)
        paths.append(local_path)
    return paths

def preprocess_images(image_paths: list, output_folder: str):
    os.makedirs(output_folder, exist_ok=True)
    optimized_paths = []
    
    for path in image_paths:
        img = cv2.imread(path)
        if img is None:
            continue
        
        # We can apply CLAHE, Denoising, etc. here.
        # For now, just save cleanly
        filename = os.path.basename(path)
        out_path = os.path.join(output_folder, filename)
        cv2.imwrite(out_path, img)
        optimized_paths.append(out_path)
        
    return optimized_paths
