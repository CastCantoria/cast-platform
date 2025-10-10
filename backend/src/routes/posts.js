import express from 'express';
import prisma from '../lib/prisma.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET tous les posts publiés
router.get("/", async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      where: { 
        published: true,
        isPublished: true 
      },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            member: {
              select: {
                firstName: true,
                lastName: true
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    res.json(posts);
  } catch (error) {
    console.error('Erreur récupération posts:', error);
    res.status(500).json({ error: "Erreur lors de la récupération des articles" });
  }
});

// GET un post par son slug
router.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const post = await prisma.post.findFirst({
      where: { 
        slug,
        published: true,
        isPublished: true 
      },
      include: {
        author: {
          select: {
            id: true,
            email: true,
            member: {
              select: {
                firstName: true,
                lastName: true,
                avatarUrl: true
              }
            }
          }
        }
      }
    });

    if (!post) {
      return res.status(404).json({ error: "Article non trouvé" });
    }

    res.json(post);
  } catch (error) {
    console.error('Erreur récupération post:', error);
    res.status(500).json({ error: "Erreur lors de la récupération de l'article" });
  }
});

export default router;