import { Queue } from 'bullmq';

const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
};

export const reconstructionQueue = new Queue('3d-reconstruction', { connection });

export const enqueueReconstructionJob = async (modelId: string, imageKeys: string[]) => {
  await reconstructionQueue.add('reconstruct', {
    modelId,
    imageKeys
  });
};
