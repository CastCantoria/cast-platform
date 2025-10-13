import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const routesDir = path.join(__dirname, 'src', 'routes');

// Templates pour chaque fichier de route
const routeTemplates = {
  'events.js': `import express from 'express';
import { 
  getEvents, 
  getEventById, 
  createEvent, 
  updateEvent, 
  deleteEvent,
  getUpcomingEvents 
} from '../controllers/eventController.js';

const router = express.Router();

router.get('/', getEvents);
router.get('/upcoming', getUpcomingEvents);
router.get('/:id', getEventById);
router.post('/', createEvent);
router.put('/:id', updateEvent);
router.delete('/:id', deleteEvent);

export default router;`,

  'auth.js': `import express from 'express';
import { 
  login, 
  register, 
  logout, 
  getProfile,
  updateProfile 
} from '../controllers/authController.js';

const router = express.Router();

router.post('/login', login);
router.post('/register', register);
router.post('/logout', logout);
router.get('/profile', getProfile);
router.put('/profile', updateProfile);

export default router;`,

  'media.js': `import express from 'express';
import { 
  getMedia, 
  getMediaById, 
  createMedia, 
  updateMedia, 
  deleteMedia 
} from '../controllers/mediaController.js';

const router = express.Router();

router.get('/', getMedia);
router.get('/:id', getMediaById);
router.post('/', createMedia);
router.put('/:id', updateMedia);
router.delete('/:id', deleteMedia);

export default router;`,

  'members.js': `import express from 'express';
import { 
  getMembers, 
  getMemberById, 
  createMember, 
  updateMember, 
  deleteMember 
} from '../controllers/memberController.js';

const router = express.Router();

router.get('/', getMembers);
router.get('/:id', getMemberById);
router.post('/', createMember);
router.put('/:id', updateMember);
router.delete('/:id', deleteMember);

export default router;`,

  'posts.js': `import express from 'express';
import { 
  getPosts, 
  getPostById, 
  createPost, 
  updatePost, 
  deletePost 
} from '../controllers/postController.js';

const router = express.Router();

router.get('/', getPosts);
router.get('/:id', getPostById);
router.post('/', createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);

export default router;`,

  'pages.js': `import express from 'express';
import { 
  getPages, 
  getPageById, 
  createPage, 
  updatePage, 
  deletePage 
} from '../controllers/pageController.js';

const router = express.Router();

router.get('/', getPages);
router.get('/:id', getPageById);
router.post('/', createPage);
router.put('/:id', updatePage);
router.delete('/:id', deletePage);

export default router;`,

  'upload.js': `import express from 'express';
import { 
  uploadFile,
  deleteFile 
} from '../controllers/uploadController.js';

const router = express.Router();

router.post('/', uploadFile);
router.delete('/:id', deleteFile);

export default router;`
};

// Corrige tous les fichiers
Object.entries(routeTemplates).forEach(([filename, content]) => {
  const filePath = path.join(routesDir, filename);
  
  try {
    fs.writeFileSync(filePath, content);
    console.log(`✅ ${filename} corrigé`);
  } catch (error) {
    console.log(`❌ Erreur avec ${filename}:`, error.message);
  }
});

console.log('\n🎯 Tous les fichiers de routes ont été corrigés !');
console.log('📋 Prochaine étape :');
console.log('   1. cd backend');
console.log('   2. npm run dev (pour tester)');
console.log('   3. railway deploy (pour déployer)');