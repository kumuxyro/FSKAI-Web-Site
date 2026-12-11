import type { Request, Response } from 'express';
import { createExpressApp } from '../backend/app.js';

const app = createExpressApp({ ensureInitPerRequest: true });

// Global 500 Error Handler for Vercel Serverless Function
app.use((err: any, _req: Request, res: Response, _next: any) => {
  console.error('[Vercel Serverless API Error]:', err);
  if (!res.headersSent) {
    res.status(500).json({ success: false, error: err?.message || 'Internal Server Error' });
  }
});

export default app;
