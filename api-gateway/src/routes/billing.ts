import express, { Router } from 'express';
// import Stripe from 'stripe'; // Mocked
import prisma from '../lib/prisma';
import { authenticate, AuthRequest } from '../middlewares/auth';

const router = Router();

router.post('/checkout', authenticate, async (req: AuthRequest, res) => {
  const userId = req.user!.id;
  
  try {
    await prisma.subscription.update({
      where: { userId },
      data: { plan: 'PRO' }
    });
    res.json({ message: 'Upgraded to PRO successfully (Mock)' });
  } catch (error) {
    res.status(500).json({ error: 'Payment logic error' });
  }
});

router.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  res.json({ received: true });
});

export default router;
