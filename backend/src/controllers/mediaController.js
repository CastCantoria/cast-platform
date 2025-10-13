import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getMedia = async (req, res) => {
  try {
    const media = await prisma.media.findMany({
      include: { uploadedBy: { select: { name: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(media);
  } catch (error) {
    console.error('Error getting media:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const getMediaById = async (req, res) => {
  try {
    const { id } = req.params;
    const media = await prisma.media.findUnique({ where: { id } });
    
    if (!media) {
      return res.status(404).json({ error: 'Média non trouvé' });
    }
    
    res.json(media);
  } catch (error) {
    console.error('Error getting media:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const createMedia = async (req, res) => {
  try {
    const media = await prisma.media.create({
      data: {
        ...req.body,
        uploadedById: 'default-user-id' // À adapter
      }
    });
    res.status(201).json(media);
  } catch (error) {
    console.error('Error creating media:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const updateMedia = async (req, res) => {
  try {
    const { id } = req.params;
    const media = await prisma.media.update({
      where: { id },
      data: req.body
    });
    res.json(media);
  } catch (error) {
    console.error('Error updating media:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.media.delete({ where: { id } });
    res.json({ message: 'Média supprimé' });
  } catch (error) {
    console.error('Error deleting media:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};