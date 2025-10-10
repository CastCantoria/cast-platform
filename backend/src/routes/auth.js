import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';  // Chemin corrigé
import { auth } from '../middleware/auth.js';

const router = express.Router();

// POST /api/auth/register - Inscription
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone } = req.body;

    console.log('📝 Tentative inscription:', { email, firstName, lastName });

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({ error: 'Un utilisateur avec cet email existe déjà' });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 12);

    // Créer l'utilisateur
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: `${firstName} ${lastName}`,
        role: 'MEMBER',
        member: {
          create: {
            firstName,
            lastName,
            phone: phone || '',
            choraleRole: 'CHORISTE',
            joinDate: new Date(),
            isActive: true
          }
        }
      },
      include: {
        member: true
      }
    });

    console.log('✅ Utilisateur créé:', user.id);

    // Générer le token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email }, 
      process.env.JWT_SECRET, 
      { expiresIn: '7d' }
    );

    // Formater la réponse
    const userResponse = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatarUrl: user.avatarUrl,
      member: user.member ? {
        id: user.member.id,
        firstName: user.member.firstName,
        lastName: user.member.lastName,
        fullName: `${user.member.firstName} ${user.member.lastName}`,
        phone: user.member.phone,
        choraleRole: user.member.choraleRole,
        joinDate: user.member.joinDate,
        isActive: user.member.isActive
      } : null
    };

    res.status(201).json({
      user: userResponse,
      token
    });

  } catch (error) {
    console.error('❌ Erreur inscription:', error);
    res.status(500).json({ error: "Erreur lors de l'inscription" });
  }
});

// POST /api/auth/login - Connexion
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('🔐 Tentative connexion:', email);

    // Trouver l'utilisateur
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        member: true
      }
    });

    if (!user) {
      console.log('❌ Utilisateur non trouvé:', email);
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    // Vérifier le mot de passe
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.log('❌ Mot de passe incorrect pour:', email);
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    console.log('✅ Connexion réussie pour:', email);

    // Générer le token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email }, 
      process.env.JWT_SECRET, 
      { expiresIn: '7d' }
    );

    // Formater la réponse
    const userResponse = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatarUrl: user.avatarUrl,
      member: user.member ? {
        id: user.member.id,
        firstName: user.member.firstName,
        lastName: user.member.lastName,
        fullName: `${user.member.firstName} ${user.member.lastName}`,
        phone: user.member.phone,
        choraleRole: user.member.choraleRole,
        joinDate: user.member.joinDate,
        isActive: user.member.isActive
      } : null
    };

    res.json({
      user: userResponse,
      token
    });

  } catch (error) {
    console.error('❌ Erreur connexion:', error);
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
});

// GET /api/auth/verify - Vérifier le token
router.get('/verify', auth, async (req, res) => {
  try {
    res.json({
      valid: true,
      user: req.user
    });
  } catch (error) {
    console.error('Erreur vérification token:', error);
    res.status(401).json({ valid: false, error: 'Token invalide' });
  }
});

// GET /api/auth/me - Récupérer le profil utilisateur
router.get('/me', auth, async (req, res) => {
  try {
    res.json({ user: req.user });
  } catch (error) {
    console.error('Erreur récupération profil:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération du profil' });
  }
});

export default router;