import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Import de la configuration de sécurité
import securityMiddleware, { createRateLimit } from './middleware/security.js';
import { securityConfig } from './config/security.js';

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

// ==================== MIDDLEWARES DE SÉCURITÉ ====================

// Headers de sécurité
app.use(securityMiddleware.securityHeaders());

// CORS sécurisé
app.use(securityMiddleware.corsMiddleware);

// Rate Limiting global
app.use(createRateLimit());

// Rate Limiting spécifique pour l'authentification
app.use('/api/auth/', createRateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 tentatives max
  message: 'Trop de tentatives de connexion, veuillez réessayer dans 15 minutes.'
}));

// Parsing sécurisé des données
app.use(express.json({
  limit: securityConfig.upload.maxFileSize,
  verify: (req, res, buf) => {
    try {
      JSON.parse(buf);
    } catch (e) {
      res.status(400).json({ error: 'Données JSON invalides' });
      throw new Error('Invalid JSON');
    }
  }
}));

app.use(express.urlencoded({
  extended: true,
  limit: securityConfig.upload.maxFileSize
}));

// Sanitization des inputs
app.use(securityMiddleware.sanitizeInput);

// Logging des requêtes (sécurité)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - IP: ${req.ip}`);
  next();
});

// Servir les fichiers statiques avec sécurité
app.use('/uploads', express.static(path.join(__dirname, '../uploads'), {
  dotfiles: 'deny',
  index: false,
  setHeaders: (res /*, filePath */) => {
    res.set('X-Content-Type-Options', 'nosniff');
  }
}));

// ==================== ROUTES DE L'API ====================

// Route de santé (sans rate limiting strict)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Serveur Cast Cantoria en ligne',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    app: process.env.APP_NAME || 'C.A.S.T. Cantoria',
    version: process.env.APP_VERSION || '1.0.0',
    security: 'enabled'
  });
});

// Routes de l'API avec sécurité
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/upload', uploadRoutes);

// ==================== GESTION DES ERREURS ====================

// ==================== GESTION DES ERREURS ====================

// 404 pour toutes les routes API non trouvées
app.use('/api', (req, res) => {
  console.warn(`🚨 Route API inconnue: ${req.method} ${req.originalUrl} - IP: ${req.ip}`);
  res.status(404).json({
    error: 'Endpoint API non trouvé',
    path: req.originalUrl,
    method: req.method
  });
});

// Middleware de gestion d'erreurs global
app.use((error, req, res, next) => {
  console.error('🔥 Erreur serveur:', {
    message: error.message,
    stack: error.stack,
    ip: req.ip,
    path: req.path,
    method: req.method
  });

  const isProduction = process.env.NODE_ENV === 'production';

  res.status(500).json({
    error: 'Erreur interne du serveur',
    message: isProduction ? 'Une erreur est survenue' : error.message,
    ...(!isProduction && { stack: error.stack })
  });
});

// ==================== DÉMARRAGE DU SERVEUR ====================

app.listen(PORT, '0.0.0.0', () => {
  console.log('='.repeat(70));
  console.log('🎵 C.A.S.T. CANTORIA - SERVEUR BACKEND SÉCURISÉ');
  console.log('='.repeat(70));
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`🔧 Environnement: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🛡️  Sécurité: ACTIVÉE`);
  console.log(`📱 Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`🏢 Organisation: ${process.env.ORGANIZATION_NAME || 'C.A.S.T. Cantoria'}`);
  console.log(`📍 URL API: http://localhost:${PORT}/api`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/api/health`);
  console.log('='.repeat(70));
});

// Gestion gracieuse de l'arrêt
process.on('SIGINT', () => {
  console.log('\n🛑 Arrêt sécurisé du serveur en cours...');
  console.log('👋 Au revoir !');
  process.exit(0);
});

process.on('uncaughtException', (error) => {
  console.error('💥 Exception non capturée:', error);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Rejet non géré:', reason);
  process.exit(1);
});