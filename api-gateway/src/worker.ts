import { Worker, Job } from 'bullmq';
import prisma from './lib/prisma';

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
};

const FASTAPI_URL = process.env.FASTAPI_URL || 'http://localhost:8000';

const worker = new Worker('3d-reconstruction', async (job: Job) => {
  const { modelId, imageKeys } = job.data;
  
  await prisma.model3D.update({
    where: { id: modelId },
    data: { status: 'PROCESSING' }
  });

  // Native fetch usage (Node 18+)
  const res = await fetch(`${FASTAPI_URL}/api/process`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ modelId, imageKeys })
  });
  
  if (!res.ok) {
    throw new Error('Failed to start python process');
  }
  
  return res.json();
}, { connection });

worker.on('completed', async (job) => {
  console.log(`Job ${job.id} dispatched to AI service successfully`);
});

worker.on('failed', async (job, err) => {
  console.error(`Job ${job?.id} failed to dispatch`, err);
  if (job) {
    await prisma.model3D.update({
      where: { id: job.data.modelId },
      data: { status: 'FAILED' }
    });
  }
});

console.log('BullMQ orchestration worker started, waiting for jobs...');
