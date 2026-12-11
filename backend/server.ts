import express from 'express';
import path from 'path';
import { createExpressApp, initializeBackend } from './app.js';

const app = createExpressApp();
const PORT = Number(process.env.BACKEND_PORT) || 5000;

// In Production (Node/Cloud Run), serve Vite built static assets
if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/admin')) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// Global 500 Error Handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('[Unhandled Server Error]:', err);
  res.status(500).json({ success: false, error: err.message || 'Internal Server Error' });
});

async function startServer() {
  await initializeBackend();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FSKAI Express Backend] Server running on http://localhost:${PORT}`);
  });
}

startServer();
