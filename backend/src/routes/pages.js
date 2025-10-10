import express from 'express';
import prisma from '../lib/prisma.js';

const router = express.Router();

// GET toutes les pages publiées
router.get("/", async (req, res) => {
  try {
    const pages = await prisma.page.findMany({
      where: { isPublished: true },
      select: {
        id: true,
        title: true,
        slug: true,
        metaTitle: true,
        metaDescription: true,
        updatedAt: true
      }
    })
    res.json(pages)
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la récupération des pages" })
  }
})

// GET une page par son slug
router.get("/:slug", async (req, res) => {
  try {
    const { slug } = req.params
    const page = await prisma.page.findFirst({
      where: { 
        slug,
        isPublished: true 
      }
    })

    if (!page) {
      return res.status(404).json({ error: "Page non trouvée" })
    }

    res.json(page)
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la récupération de la page" })
  }
})

export default router