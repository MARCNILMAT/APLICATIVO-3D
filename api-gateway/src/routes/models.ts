import { Router } from 'express';
import multer from 'multer';
import prisma from '../lib/prisma';
import { authenticate, AuthRequest } from '../middlewares/auth';
import { uploadFile } from '../services/s3';
import { enqueueReconstructionJob } from '../services/queue';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', authenticate, upload.array('images', 50), async (req: AuthRequest, res) => {
  if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
    return res.status(400).json({ error: 'No files uploaded' });
  }

  const userId = req.user!.id;
  const files = req.files as Express.Multer.File[];
  const { name } = req.body;

  const subscription = await prisma.subscription.findUnique({ where: { userId } });
  if (subscription?.plan === 'FREE' && subscription.modelsUsed >= 3) {
    return res.status(403).json({ error: 'Monthly free quota exceeded. Upgrade to PRO.' });
  }

  try {
    const model = await prisma.model3D.create({
      data: {
        userId,
        name: name || 'Untitled Model',
        status: 'PENDING'
      }
    });

    const imageKeys = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const key = `${userId}/${model.id}/raw/${i}-${file.originalname}`;
      await uploadFile(key, file.buffer, file.mimetype);
      imageKeys.push(key);
    }

    await prisma.model3D.update({
      where: { id: model.id },
      data: { imageKeys }
    });

    res.json({ message: 'Images uploaded successfully', modelId: model.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Upload failed' });
  }
});

router.post('/generate', authenticate, async (req: AuthRequest, res) => {
  const { modelId } = req.body;
  const userId = req.user!.id;

  const model = await prisma.model3D.findFirst({ where: { id: modelId, userId } });
  if (!model) return res.status(404).json({ error: 'Model not found' });

  if (model.status !== 'PENDING') {
    return res.status(400).json({ error: 'Model already processing or completed' });
  }

  await prisma.model3D.update({
    where: { id: modelId },
    data: { status: 'PROCESSING' }
  });

  await prisma.subscription.update({
    where: { userId },
    data: { modelsUsed: { increment: 1 } }
  });

  await enqueueReconstructionJob(modelId, model.imageKeys);

  res.json({ message: '3D reconstruction started', modelId });
});

router.get('/status/:id', authenticate, async (req: AuthRequest, res) => {
  const model = await prisma.model3D.findFirst({ where: { id: req.params.id, userId: req.user!.id } });
  if (!model) return res.status(404).json({ error: 'Model not found' });
  res.json({ status: model.status, modelObjKey: model.modelObjKey, modelStlKey: model.modelStlKey });
});

router.get('/:id', authenticate, async (req: AuthRequest, res) => {
  const model = await prisma.model3D.findFirst({ where: { id: req.params.id, userId: req.user!.id } });
  if (!model) return res.status(404).json({ error: 'Model not found' });
  res.json(model);
});

router.put('/:id/edit', authenticate, async (req: AuthRequest, res) => {
  const { referenceScale } = req.body;
  const model = await prisma.model3D.findFirst({ where: { id: req.params.id, userId: req.user!.id } });

  if (!model) return res.status(404).json({ error: 'Model not found' });
  
  const updated = await prisma.model3D.update({
    where: { id: model.id },
    data: { referenceScale }
  });
  
  res.json({ message: 'Model updated', updated });
});

router.post('/export', authenticate, async (req: AuthRequest, res) => {
  res.json({ message: 'Export trigger logic placeholder' });
});

export default router;
