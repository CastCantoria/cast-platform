import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { auth } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Configuration du stockage Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// Filtrage des fichiers
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Type de fichier non autorisé. Seules les images sont acceptées.'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB max
  }
});

// POST upload d'image
router.post("/image", auth, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Aucun fichier uploadé" });
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    
    res.json({
      message: "Fichier uploadé avec succès",
      url: fileUrl,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size
    });
  } catch (error) {
    console.error('Erreur upload:', error);
    res.status(500).json({ error: "Erreur lors de l'upload du fichier" });
  }
});

// POST upload d'avatar
router.post("/avatar", auth, upload.single('avatar'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Aucun fichier uploadé" });
    }

    const fileUrl = `/uploads/${req.file.filename}`;

    // Mettre à jour l'avatar de l'utilisateur dans la base de données
    const prisma = (await import('../lib/prisma.js')).default;
    
    await prisma.user.update({
      where: { id: req.user.id },
      data: { avatarUrl: fileUrl }
    });

    res.json({
      message: "Avatar uploadé avec succès",
      url: fileUrl,
      filename: req.file.filename
    });
  } catch (error) {
    console.error('Erreur upload avatar:', error);
    res.status(500).json({ error: "Erreur lors de l'upload de l'avatar" });
  }
});

// Gestion des erreurs Multer
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: "Fichier trop volumineux. Taille maximale: 5MB" });
    }
  }
  
  res.status(400).json({ error: error.message });
});

export default router;