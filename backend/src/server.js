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

// Import des routes
import authRoutes from './routes/auth.js';
import eventRoutes from './routes/events.js';
import mediaRoutes from './routes/media.js';
import memberRoutes from './routes/members.js';
import postRoutes from './routes/posts.js';
import pageRoutes from './routes/pages.js';
import uploadRoutes from './routes/upload.js';

const app = express();
const PORT = process.env.PORT || 5000;

// ==================== CONFIGURATION CORS ====================

app.use(cors({
  origin: [
    'https://cast-lumen.vercel.app',
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:5173'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
}));

// ==================== MIDDLEWARES ====================

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging des requêtes
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - Origin: ${req.headers.origin}`);
  next();
});

// Servir les fichiers statiques
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// ==================== ROUTES DE L'API ====================

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Serveur Cast Cantoria en ligne',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/api/test-cors', (req, res) => {
  res.json({
    message: 'Test CORS réussi',
    origin: req.headers.origin,
    timestamp: new Date().toISOString()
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

// ==================== GESTION DES ERREURS ====================

// 🚨 CORRECTION : Route 404 sans caractère * problématique
app.use('/api', (req, res) => {
  res.status(404).json({
    error: 'Endpoint API non trouvé',
    path: req.originalUrl,
    method: req.method
  });
});

// Middleware de gestion d'erreurs global
app.use((error, req, res, next) => {
  console.error('🔥 Erreur serveur:', error.message);
  
  res.status(500).json({
    error: 'Erreur interne du serveur',
    message: process.env.NODE_ENV === 'production' ? 'Une erreur est survenue' : error.message
  });
});

// ==================== DÉMARRAGE DU SERVEUR ====================

app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(70));
  console.log('🎵 C.A.S.T. CANTORIA - SERVEUR BACKEND');
  console.log('='.repeat(70));
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`🔧 Environnement: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 CORS: CONFIGURÉ`);
  console.log(`📱 Frontend: http://localhost:3000`);
  console.log(`📍 URL API: http://localhost:${PORT}/api`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(70));
});