import express from 'express';
import prisma from '../lib/prisma.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

/**
 * GET /api/events/upcoming
 * Récupérer les 3 prochains événements à venir
 */
router.get('/upcoming', async (req, res) => {
  console.log('📍 Route /api/events/upcoming appelée');

  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Début de la journée

    console.log('📅 Recherche événements après:', today);

    const upcomingEvents = await prisma.event.findMany({
      where: {
        date: {
          gte: today
        }
      },
      include: {
        author: {
          select: { name: true, email: true }
        }
      },
      orderBy: { date: 'asc' },
      take: 3
    });

    console.log(`✅ ${upcomingEvents.length} événement(s) trouvé(s)`);
    res.json(upcomingEvents);

  } catch (error) {
    console.error('❌ Erreur récupération événements à venir:', error);

    // Fallback avec données mockées
    console.log('🔄 Utilisation des données mockées en fallback');
    const mockEvents = [
      {
        id: 'fallback-1',
        title: "Concert de Printemps",
        description: "Un concert célébrant l'arrivée du printemps avec des œuvres sacrées et classiques",
        date: new Date('2024-04-15T20:00:00'),
        location: "Église Saint-Pierre, Tana",
        imageUrl: "/images/concert1.jpg",
        author: { name: "C.A.S.T. Cantoria", email: "contact@castcantoria.com" },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 'fallback-2',
        title: "Festival de Musique Sacrée",
        description: "Participation au festival annuel de musique sacrée de Madagascar",
        date: new Date('2024-05-20T19:30:00'),
        location: "Cathédrale d'Andohalo",
        imageUrl: "/images/concert2.jpg",
        author: { name: "C.A.S.T. Cantoria", email: "contact@castcantoria.com" },
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    res.json(mockEvents);
  }
});

/**
 * GET /api/events
 * Récupérer tous les événements
 */
router.get('/', async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      include: {
        author: { select: { name: true, email: true } }
      },
      orderBy: { date: 'asc' }
    });

    res.json(events);
  } catch (error) {
    console.error('Erreur récupération événements:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération des événements' });
  }
});

/**
 * GET /api/events/:id
 * Récupérer un événement par ID
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const event = await prisma.event.findUnique({
      where: { id: String(id) }, // sécurisation
      include: {
        author: { select: { name: true, email: true } }
      }
    });

    if (!event) {
      return res.status(404).json({ error: 'Événement non trouvé' });
    }

    res.json(event);
  } catch (error) {
    console.error('Erreur récupération événement:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération de l\'événement' });
  }
});

/**
 * POST /api/events
 * Créer un événement (admin seulement)
 */
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, date, location, imageUrl } = req.body;

    if (!['ADMIN', 'SUPER_ADMIN'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Accès non autorisé' });
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        date: new Date(date),
        location,
        imageUrl,
        authorId: req.user.id
      },
      include: {
        author: { select: { name: true, email: true } }
      }
    });

    res.status(201).json(event);
  } catch (error) {
    console.error('Erreur création événement:', error);
    res.status(500).json({ error: 'Erreur lors de la création de l\'événement' });
  }
});

/**
 * PUT /api/events/:id
 * Mettre à jour un événement (admin seulement)
 */
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, location, imageUrl } = req.body;

    if (!['ADMIN', 'SUPER_ADMIN'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Accès non autorisé' });
    }

    const event = await prisma.event.update({
      where: { id: String(id) },
      data: {
        title,
        description,
        date: date ? new Date(date) : undefined,
        location,
        imageUrl
      },
      include: {
        author: { select: { name: true, email: true } }
      }
    });

    res.json(event);
  } catch (error) {
    console.error('Erreur mise à jour événement:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour de l\'événement' });
  }
});

/**
 * DELETE /api/events/:id
 * Supprimer un événement (admin seulement)
 */
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    if (!['ADMIN', 'SUPER_ADMIN'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Accès non autorisé' });
    }

    await prisma.event.delete({
      where: { id: String(id) }
    });

    res.json({ message: 'Événement supprimé avec succès' });
  } catch (error) {
    console.error('Erreur suppression événement:', error);
    res.status(500).json({ error: 'Erreur lors de la suppression de l\'événement' });
  }
});

export default router;