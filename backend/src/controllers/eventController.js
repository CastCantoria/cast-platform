import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Récupérer tous les événements
export const getEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      include: { author: { select: { name: true, email: true } } },
      orderBy: { date: 'desc' }
    });
    res.json(events);
  } catch (error) {
    console.error('Error getting events:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer les événements à venir
export const getUpcomingEvents = async (req, res) => {
  try {
    const today = new Date();
    const events = await prisma.event.findMany({
      where: {
        date: { gte: today }
      },
      include: { author: { select: { name: true } } },
      orderBy: { date: 'asc' },
      take: 10
    });
    res.json(events);
  } catch (error) {
    console.error('Error getting upcoming events:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer un événement par ID
export const getEventById = async (req, res) => {
  try {
    const { id } = req.params;
    const event = await prisma.event.findUnique({
      where: { id },
      include: { author: { select: { name: true, email: true } } }
    });
    
    if (!event) {
      return res.status(404).json({ error: 'Événement non trouvé' });
    }
    
    res.json(event);
  } catch (error) {
    console.error('Error getting event:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Créer un événement
export const createEvent = async (req, res) => {
  try {
    const { title, description, date, location, imageUrl } = req.body;
    const event = await prisma.event.create({
      data: {
        title,
        description,
        date: new Date(date),
        location,
        imageUrl,
        authorId: req.user?.id || 'default-user-id' // À adapter avec l'authentification
      }
    });
    res.status(201).json(event);
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Mettre à jour un événement
export const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, location, imageUrl } = req.body;
    
    const event = await prisma.event.update({
      where: { id },
      data: { title, description, date: new Date(date), location, imageUrl }
    });
    
    res.json(event);
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Supprimer un événement
export const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.event.delete({ where: { id } });
    res.json({ message: 'Événement supprimé' });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};