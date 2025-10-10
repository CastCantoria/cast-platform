// backend/src/config/googleAuth.js
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { prisma } from '../config/database.js';

// Configuration Google OAuth
const googleAuthConfig = {
  clientID: process.env.GOOGLE_CLIENT_ID || 'votre_client_id',
  clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'votre_client_secret',
  callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/google/callback',
  scope: ['profile', 'email']
};

// Configuration de la stratégie Google
passport.use(new GoogleStrategy(googleAuthConfig, 
  async (accessToken, refreshToken, profile, done) => {
    try {
      console.log('🔐 Tentative d\'authentification Google:', profile.emails[0].value);
      
      // Chercher l'utilisateur existant
      let user = await prisma.user.findUnique({
        where: { email: profile.emails[0].value },
        include: { member: true }
      });

      if (user) {
        console.log('✅ Utilisateur existant trouvé:', user.email);
        return done(null, user);
      }

      // Créer un nouvel utilisateur
      console.log('👤 Création d\'un nouvel utilisateur Google');
      user = await prisma.user.create({
        data: {
          email: profile.emails[0].value,
          name: profile.displayName,
          password: 'google-auth-' + Date.now(), // Mot de passe unique
          avatarUrl: profile.photos?.[0]?.value,
          role: 'MEMBER'
        },
        include: { member: true }
      });

      console.log('✅ Nouvel utilisateur créé:', user.email);
      return done(null, user);
    } catch (error) {
      console.error('❌ Erreur Google Strategy:', error);
      return done(error, null);
    }
  }
));

// Sérialisation de l'utilisateur
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// Désérialisation de l'utilisateur
passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      include: { member: true }
    });
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// Export par défaut
export default passport;