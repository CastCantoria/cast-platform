import express from 'express';
import prisma from '../lib/prisma.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET tous les utilisateurs (admin seulement)
router.get("/", auth, async (req, res) => {
  try {
    // Vérifier si l'utilisateur est admin
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: "Accès non autorisé" });
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        role: true,
        avatarUrl: true,
        createdAt: true,
        updatedAt: true,
        member: {
          select: {
            firstName: true,
            lastName: true,
            phone: true,
            isActive: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });
    
    res.json(users);
  } catch (error) {
    console.error('Erreur récupération utilisateurs:', error);
    res.status(500).json({ error: "Erreur lors de la récupération des utilisateurs" });
  }
});

// GET profil de l'utilisateur connecté
router.get("/me", auth, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        role: true,
        avatarUrl: true,
        createdAt: true,
        member: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            address: true,
            voiceType: true,
            role: true,
            joinDate: true,
            favoriteVerse: true,
            testimony: true,
            isActive: true
          }
        }
      }
    });

    if (!user) {
      return res.status(404).json({ error: "Utilisateur non trouvé" });
    }

    res.json(user);
  } catch (error) {
    console.error('Erreur récupération profil:', error);
    res.status(500).json({ error: "Erreur lors de la récupération du profil" });
  }
});

// PUT mettre à jour le profil utilisateur
router.put("/me", auth, async (req, res) => {
  try {
    const { firstName, lastName, phone, address, voiceType, favoriteVerse, testimony } = req.body;

    // Vérifier si l'utilisateur a un profil membre
    const userWithMember = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { member: true }
    });

    if (!userWithMember.member) {
      return res.status(404).json({ error: "Profil membre non trouvé" });
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        member: {
          update: {
            firstName: firstName || undefined,
            lastName: lastName || undefined,
            phone: phone || undefined,
            address: address || undefined,
            voiceType: voiceType || undefined,
            favoriteVerse: favoriteVerse || undefined,
            testimony: testimony || undefined
          }
        }
      },
      select: {
        id: true,
        email: true,
        role: true,
        avatarUrl: true,
        member: {
          select: {
            firstName: true,
            lastName: true,
            phone: true,
            address: true,
            voiceType: true,
            favoriteVerse: true,
            testimony: true
          }
        }
      }
    });

    res.json(updatedUser);
  } catch (error) {
    console.error('Erreur mise à jour profil:', error);
    res.status(500).json({ error: "Erreur lors de la mise à jour du profil" });
  }
});

// DELETE supprimer un utilisateur (admin seulement)
router.delete("/:id", auth, async (req, res) => {
  try {
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: "Accès non autorisé" });
    }

    const { id } = req.params;

    // Empêcher l'auto-suppression
    if (id === req.user.id) {
      return res.status(400).json({ error: "Vous ne pouvez pas supprimer votre propre compte" });
    }

    await prisma.user.delete({
      where: { id }
    });

    res.json({ message: "Utilisateur supprimé avec succès" });
  } catch (error) {
    console.error('Erreur suppression utilisateur:', error);
    res.status(500).json({ error: "Erreur lors de la suppression de l'utilisateur" });
  }
});

export default router;