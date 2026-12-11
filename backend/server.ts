import express from 'express';
import cors from 'cors';
import path from 'path';
import apiRoutes from './routes/api.js';
import { connectMongoDB } from './config/mongodb.js';

const app = express();
const PORT = Number(process.env.BACKEND_PORT) || 5000;

app.set('trust proxy', 1);

// Restrict CORS to known local/app origins rather than wildcard '*' on authenticated endpoints
const allowedOrigins = new Set<string>([
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
]);
if (process.env.APP_URL) {
  allowedOrigins.add(process.env.APP_URL.replace(/\/$/, ''));
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow same-origin / server-to-server requests with no Origin header
      if (!origin) return callback(null, true);
      const normalized = origin.replace(/\/$/, '');
      if (allowedOrigins.has(normalized)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Prevent search engines from indexing private admin routes and APIs
app.use(['/admin', '/api/admin'], (_req, res, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  next();
});

// Increased body parser limit to support image uploads
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Serve static uploads folder
const uploadsPath = path.join(process.cwd(), 'public', 'uploads');
app.use('/uploads', express.static(uploadsPath));

// API Routes
app.use('/api', apiRoutes);

// 404 handler for API routes
app.use('/api/*', (_req, res) => {
  res.status(404).json({ success: false, error: 'API Endpoint Not Found' });
});

// In Production, serve Vite built static assets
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
  await connectMongoDB();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FSKAI Express Backend] Server running on http://localhost:${PORT}`);
  });
}

startServer();
