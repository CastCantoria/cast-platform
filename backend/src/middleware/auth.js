import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';

export const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Token d\'accès manquant' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      include: {
        member: true
      }
    });

    if (!user) {
      return res.status(401).json({ error: 'Utilisateur non trouvé' });
    }

    // Formater l'utilisateur pour le frontend
    req.user = {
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

    next();
  } catch (error) {
    console.error('Erreur authentification:', error);
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expiré' });
    }
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Token invalide' });
    }
    
    res.status(500).json({ error: 'Erreur d\'authentification' });
  }
};

export const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentification requise' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: 'Accès refusé',
        required: roles,
        current: req.user.role
      });
    }

    next();
  };
};

export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  MEMBER: 'MEMBER'
};