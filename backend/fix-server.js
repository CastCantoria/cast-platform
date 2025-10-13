import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const serverContent = `import express from 'express';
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

// ==================== CONFIGURATION CORS SIMPLIFIÉE ====================

app.use(cors({
  origin: [
    'https://cast-lumen.vercel.app',
    'http://localhost:3000',
    'http://localhost:5173'
  ],
  credentials: true
}));

// ==================== MIDDLEWARES DE BASE ====================

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging des requêtes
app.use((req, res, next) => {
  console.log(\`\${new Date().toISOString()} - \${req.method} \${req.path}\`);
  next();
});

// ==================== ROUTES DE L'API ====================

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Serveur Cast Cantoria en ligne',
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

// ==================== DÉMARRAGE DU SERVEUR ====================

app.listen(PORT, '0.0.0.0', () => {
  console.log('🚀 Serveur démarré sur le port', PORT);
  console.log('🔗 Health Check: http://localhost:' + PORT + '/api/health');
});`;

// Écrit le fichier corrigé
const serverPath = path.join(__dirname, 'src', 'server.js');
fs.writeFileSync(serverPath, serverContent);

console.log('✅ server.js corrigé avec succès!');
console.log('🎯 Prochaine étape: npm run dev');