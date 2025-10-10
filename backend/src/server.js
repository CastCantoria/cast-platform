import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Configuration dotenv
dotenv.config();

// Configuration ES Modules pour __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import des routes (ES Modules)
import authRoutes from './routes/auth.js';
import eventRoutes from './routes/events.js';
import mediaRoutes from './routes/media.js';
import memberRoutes from './routes/members.js';
import postRoutes from './routes/posts.js';
import pageRoutes from './routes/pages.js';
import uploadRoutes from './routes/upload.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware CORS élargi pour le développement
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-auth-token']
}));

// Middleware pour parser le JSON
app.use(express.json({ limit: process.env.UPLOAD_MAX_SIZE || '10mb' }));
app.use(express.urlencoded({ extended: true, limit: process.env.UPLOAD_MAX_SIZE || '10mb' }));

// Middleware de logging pour le débogage
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - Body:`, req.body);
  next();
});

// Servir les fichiers statiques
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Route de santé AVANT les autres routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Serveur Cast Cantoria en ligne',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    app: process.env.APP_NAME || 'C.A.S.T. Cantoria',
    version: process.env.APP_VERSION || '1.0.0'
  });
});

// Route racine de l'API
app.get('/api', (req, res) => {
  res.json({
    message: 'Bienvenue sur l\'API C.A.S.T. Cantoria',
    version: process.env.APP_VERSION || '1.0.0',
    endpoints: {
      auth: '/api/auth',
      events: '/api/events',
      media: '/api/media',
      members: '/api/members',
      posts: '/api/posts',
      upload: '/api/upload'
    },
    documentation: 'https://github.com/castcantoria/docs'
  });
});

// Routes de l'API
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/upload', uploadRoutes);

// Gestion des erreurs 404 pour l'API
app.use('/api/*', (req, res) => {
  console.log(`❌ Route API non trouvée: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ 
    error: 'Endpoint API non trouvé',
    path: req.originalUrl,
    method: req.method,
    available_endpoints: [
      '/api/auth/login',
      '/api/auth/register',
      '/api/events',
      '/api/media',
      '/api/members',
      '/api/health'
    ]
  });
});

// Middleware de gestion d'erreurs global
app.use((error, req, res, next) => {
  console.error('🔥 Erreur serveur:', error);
  res.status(500).json({ 
    error: 'Erreur interne du serveur',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Une erreur est survenue',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  });
});

// Gestion gracieuse de l'arrêt
process.on('SIGINT', async () => {
  console.log('🛑 Arrêt du serveur en cours...');
  console.log('👋 Au revoir !');
  process.exit(0);
});

// Démarrage du serveur
app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(60));
  console.log('🎵 C.A.S.T. CANTORIA - SERVEUR BACKEND');
  console.log('='.repeat(60));
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📱 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`🔧 Environnement: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🏢 Organisation: ${process.env.ORGANIZATION_NAME || 'C.A.S.T. Cantoria'}`);
  console.log(`📍 URL API: http://localhost:${PORT}/api`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(60));
});