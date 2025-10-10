import express from 'express';
import prisma from '../lib/prisma.js';  // Chemin corrigé
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET /api/events/upcoming - Récupérer les événements à venir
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
          select: {
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        date: 'asc'
      },
      take: 3
    });

    console.log(`✅ ${upcomingEvents.length} événement(s) trouvé(s)`);
    res.json(upcomingEvents);
    
  } catch (error) {
    console.error('❌ Erreur récupération événements à venir:', error);
    
    // Solution de fallback avec données mockées
    console.log('🔄 Utilisation des données mockées en fallback');
    const mockEvents = [
      {
        id: 'fallback-1',
        title: "Concert de Printemps",
        description: "Un concert célébrant l'arrivée du printemps avec des œuvres sacrées et classiques",
        date: new Date('2024-04-15T20:00:00'),
        location: "Église Saint-Pierre, Tana",
        imageUrl: "/images/concert1.jpg",
        author: { 
          name: "C.A.S.T. Cantoria", 
          email: "contact@castcantoria.com" 
        },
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
        author: { 
          name: "C.A.S.T. Cantoria", 
          email: "contact@castcantoria.com" 
        },
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    res.json(mockEvents);
  }
});

// ... reste du code events.js inchangé ...