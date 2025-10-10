import cloudinary from '../config/cloudinary.js';
import { prisma } from '../config/database.js';

export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Aucun fichier téléchargé' });
    }

    const { title, type } = req.body;
    const file = req.file;

    // Déterminer le type de média
    let mediaType;
    if (file.mimetype.startsWith('image/')) {
      mediaType = 'IMAGE';
    } else if (file.mimetype.startsWith('video/')) {
      mediaType = 'VIDEO';
    } else if (file.mimetype.startsWith('audio/')) {
      mediaType = 'AUDIO';
    } else {
      mediaType = 'DOCUMENT';
    }

    // Upload vers Cloudinary
    const result = await cloudinary.uploader.upload(file.path, {
      resource_type: 'auto',
      folder: 'r500-b-media'
    });

    // Créer l'entrée en base de données
    const media = await prisma.media.create({
      data: {
        title: title || file.originalname,
        type: mediaType,
        url: result.secure_url,
        thumbnail: result.resource_type === 'image' ? result.secure_url : null,
        authorId: req.user.id
      }
    });

    res.status(201).json({
      message: 'Média téléchargé avec succès',
      media
    });
  } catch (error) {
    console.error('Erreur upload média:', error);
    res.status(500).json({ error: 'Erreur lors du téléchargement du média' });
  }
};

export const getMedia = async (req, res) => {
  try {
    const { type } = req.query;
    
    const where = type ? { type } : {};
    
    const media = await prisma.media.findMany({
      where,
      include: {
        author: {
          select: {
            name: true,
            email: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json(media);
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la récupération des médias' });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;

    // Vérifier si le média existe
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) {
      return res.status(404).json({ error: 'Média non trouvé' });
    }

    // Supprimer de Cloudinary
    const publicId = media.url.split('/').pop().split('.')[0];
    await cloudinary.uploader.destroy(`r500-b-media/${publicId}`);

    // Supprimer de la base de données
    await prisma.media.delete({ where: { id } });

    res.json({ message: 'Média supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: 'Erreur lors de la suppression du média' });
  }
};