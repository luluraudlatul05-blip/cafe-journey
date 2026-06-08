// Vercel serverless entry point — loads env then exports Express app
import '../backend/src/config/env.js';
import app from '../backend/src/index.js';

export default app;
