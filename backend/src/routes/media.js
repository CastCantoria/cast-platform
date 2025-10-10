import express from 'express';
import { auth } from '../middleware/auth.js';
import prisma from '../lib/prisma.js';

const router = express.Router();

// GET /api/media - Récupérer tous les médias
router.get('/', async (req, res) => {
  try {
    const media = await prisma.media.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        uploadedBy: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    res.json(media);
  } catch (error) {
    console.error('Erreur récupération médias:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des médias' });
  }
});

// GET /api/media/:id - Récupérer un média par ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const media = await prisma.media.findUnique({
      where: { id },
      include: {
        uploadedBy: {
          select: {
            name: true,
            email: true
          }
        }
      }
    });

    if (!media) {
      return res.status(404).json({ error: 'Média non trouvé' });
    }

    res.json(media);
  } catch (error) {
    console.error('Erreur récupération média:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération du média' });
  }
});

export default router;