import express from 'express';
import prisma from '../lib/prisma.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET tous les membres
router.get("/", async (req, res) => {
  try {
    const members = await prisma.member.findMany({
      where: { isActive: true },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        voiceType: true,
        role: true,
        joinDate: true,
        favoriteVerse: true,
        testimony: true,
        isActive: true,
        user: {
          select: {
            email: true,
            avatarUrl: true
          }
        }
      },
      orderBy: [
        { role: 'asc' },
        { lastName: 'asc' }
      ]
    });
    
    res.json(members);
  } catch (error) {
    console.error('Erreur récupération membres:', error);
    res.status(500).json({ error: "Erreur lors de la récupération des membres" });
  }
});

// GET un membre par ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    
    const member = await prisma.member.findUnique({
      where: { id },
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
        isActive: true,
        user: {
          select: {
            email: true,
            avatarUrl: true,
            createdAt: true
          }
        }
      }
    });

    if (!member) {
      return res.status(404).json({ error: "Membre non trouvé" });
    }

    res.json(member);
  } catch (error) {
    console.error('Erreur récupération membre:', error);
    res.status(500).json({ error: "Erreur lors de la récupération du membre" });
  }
});

// POST créer un nouveau membre (admin seulement)
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ error: "Accès non autorisé" });
    }

    const {
      firstName,
      lastName,
      phone,
      address,
      voiceType,
      role,
      favoriteVerse,
      testimony,
      email,
      password
    } = req.body;

    // Créer l'utilisateur et le membre en même temps
    const newMember = await prisma.user.create({
      data: {
        email,
        password, // Note: Devrait être hashé dans un vrai scénario
        role: 'MEMBER',
        member: {
          create: {
            firstName,
            lastName,
            phone,
            address,
            voiceType,
            role: role || 'CHORISTE',
            favoriteVerse,
            testimony
          }
        }
      },
      select: {
        id: true,
        email: true,
        role: true,
        member: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
            voiceType: true,
            role: true
          }
        }
      }
    });

    res.status(201).json(newMember);
  } catch (error) {
    console.error('Erreur création membre:', error);
    
    if (error.code === 'P2002') {
      return res.status(400).json({ error: "Un utilisateur avec cet email existe déjà" });
    }
    
    res.status(500).json({ error: "Erreur lors de la création du membre" });
  }
});

// PUT mettre à jour un membre
router.put("/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      firstName,
      lastName,
      phone,
      address,
      voiceType,
      role,
      favoriteVerse,
      testimony,
      isActive
    } = req.body;

    // Vérifier les permissions
    const currentUser = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: { member: true }
    });

    // Seul l'admin ou le membre lui-même peut modifier
    if (currentUser.role !== 'ADMIN' && currentUser.member?.id !== id) {
      return res.status(403).json({ error: "Accès non autorisé" });
    }

    const updatedMember = await prisma.member.update({
      where: { id },
      data: {
        firstName: firstName || undefined,
        lastName: lastName || undefined,
        phone: phone || undefined,
        address: address || undefined,
        voiceType: voiceType || undefined,
        role: role || undefined,
        favoriteVerse: favoriteVerse || undefined,
        testimony: testimony || undefined,
        isActive: isActive !== undefined ? isActive : undefined
      },
      include: {
        user: {
          select: {
            email: true,
            avatarUrl: true
          }
        }
      }
    });

    res.json(updatedMember);
  } catch (error) {
    console.error('Erreur mise à jour membre:', error);
    res.status(500).json({ error: "Erreur lors de la mise à jour du membre" });
  }
});

export default router;