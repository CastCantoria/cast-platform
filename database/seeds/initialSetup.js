// database/seeds/initialSetup.js
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌿 Début de la création sacrée de la base...');
  
  try {
    // Création de l'admin principal
    const adminPassword = await bcrypt.hash('cast2024', 12);
    
    const adminUser = await prisma.user.upsert({
      where: { email: 'ad-castcantoria@outlook.fr' },
      update: {},
      create: {
        email: 'ad-castcantoria@outlook.fr',
        password: adminPassword,
        role: 'ADMIN',
        member: {
          create: {
            firstName: 'Liva',
            lastName: 'ANDRIAMANALINARIVO',
            role: 'PRESIDENT',
            favoriteVerse: 'Psaume 150 - Louez Dieu avec les instruments',
            testimony: 'Fondateur du C.A.S.T. Cantoria en 2003'
          }
        }
      }
    });
    
    console.log('✅ Admin créé :', adminUser.email);
    console.log('🎵 Base de données sanctifiée et prête !');
  } catch (error) {
    console.error('❌ Erreur lors de la création:', error);
  }
}

main()
  .finally(async () => {
    await prisma.$disconnect();
  });