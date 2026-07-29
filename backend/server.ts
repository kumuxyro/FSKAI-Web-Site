import express from 'express';
import cors from 'cors';
import path from 'path';
import apiRoutes from './routes/api.js';

const app = express();
const PORT = Number(process.env.BACKEND_PORT) || 5000;

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRoutes);

// In Production, serve Vite built static assets
if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[FSKAI Express Backend] Server running on http://localhost:${PORT}`);
});
