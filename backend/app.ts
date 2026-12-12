import express from 'express';
import cors from 'cors';
import path from 'path';
import apiRoutes from './routes/api.js';
import { connectMongoDB, hasConfiguredMongoUri, isMongoConnected } from './config/mongodb.js';
import { dataStore } from './store/jsonStore.js';
import { ensureMediaSeeded } from './services/mediaRepository.js';
import { ensurePermanentSuperAdmin } from './controllers/authController.js';

let initPromise: Promise<void> | null = null;
let mongoPostInitDone = false;

export function initializeBackend(): Promise<void> {
  // If MONGODB_URI is configured but connection dropped or failed transiently, allow a clean retry
  if (initPromise && hasConfiguredMongoUri() && !isMongoConnected()) {
    initPromise = null;
  }

  if (!initPromise) {
    initPromise = (async () => {
      const connected = await connectMongoDB();
      if (connected && !mongoPostInitDone) {
        mongoPostInitDone = true;
        await dataStore.normalizeMasterBeltRankInDb();
        await dataStore.cleanupSeededDemoApplications();
      }
      await ensurePermanentSuperAdmin();
      await ensureMediaSeeded();
    })().catch((err) => {
      // Allow retry on next invocation if cold-start initialization failed transiently
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

function buildAllowedOrigins(): Set<string> {
  const allowedOrigins = new Set<string>([
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'http://localhost:5000',
    'http://127.0.0.1:5000',
  ]);

  const candidates = [
    process.env.APP_URL,
    process.env.FRONTEND_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    ...(process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : []),
  ];

  for (const raw of candidates) {
    const cleaned = raw?.trim().replace(/\/$/, '');
    if (cleaned) {
      allowedOrigins.add(cleaned);
    }
  }

  return allowedOrigins;
}

export function createExpressApp(options?: { ensureInitPerRequest?: boolean }) {
  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = buildAllowedOrigins();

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

  // Ensure DB & media seed initialization completes on serverless cold starts
  if (options?.ensureInitPerRequest) {
    app.use(async (_req, _res, next) => {
      try {
        await initializeBackend();
        next();
      } catch (err) {
        next(err);
      }
    });
  }

  // Serve static uploads folder
  const uploadsPath = process.env.VERCEL
    ? path.resolve('/tmp', 'fskai-uploads')
    : path.join(process.cwd(), 'public', 'uploads');
  app.use('/uploads', express.static(uploadsPath));

  // API Routes
  app.use('/api', apiRoutes);

  // 404 handler for API routes
  app.use('/api/*', (_req, res) => {
    res.status(404).json({ success: false, error: 'API Endpoint Not Found' });
  });

  return app;
}
