import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import billingRoutes from './routes/billing';
import modelRoutes from './routes/models';

dotenv.config();

const app = express();

app.use(cors());
// Stripe webhook needs raw body, but we'll apply json globally except for webhooks
app.use((req, res, next) => {
  if (req.originalUrl === '/billing/webhook') {
    next();
  } else {
    express.json()(req, res, next);
  }
});

app.use('/auth', authRoutes);
app.use('/billing', billingRoutes);
app.use('/models', modelRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'API Gateway' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`API Gateway running on port ${port}`);
});
