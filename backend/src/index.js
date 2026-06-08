import express from 'express';
import cors from 'cors';
import './config/env.js';
import cafesRouter from './routes/cafes.js';
import dessertsRouter from './routes/desserts.js';
import reviewsRouter from './routes/reviews.js';
import menusRouter from './routes/menus.js';
import statsRouter from './routes/stats.js';
import aiRouter from './routes/ai.js';
import authRouter from './routes/auth.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 3001;

const allowedOrigins = [
  process.env.FRONTEND_URL,
  'http://localhost:5173',
  'http://localhost:3000',
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
      callback(null, true);
    } else {
      callback(null, allowedOrigins[0] || true);
    }
  },
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Cafe Journey API is running',
    supabase: Boolean(process.env.SUPABASE_URL && (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY)),
    openai: Boolean(process.env.OPENAI_API_KEY),
  });
});

app.use('/api/cafes', cafesRouter);
app.use('/api/desserts', dessertsRouter);
app.use('/api/reviews', reviewsRouter);
app.use('/api/menus', menusRouter);
app.use('/api/stats', statsRouter);
app.use('/api/ai', aiRouter);
app.use('/api/auth', authRouter);

app.use(notFound);
app.use(errorHandler);

// Only start HTTP server when running locally (not on Vercel serverless)
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`☕ Cafe Journey API running on http://localhost:${PORT}`);
  });
}

export default app;
