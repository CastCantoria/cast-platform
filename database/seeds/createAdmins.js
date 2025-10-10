// database/seeds/createAdmins.js
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const adminUsers = [
  {
    email: 'ad-castcantoria@outlook.fr',
    name: 'Administrateur Cast Cantoria',
    role: 'SUPER_ADMIN'
  },
  {
    email: 'eric.rasamimanana@gmail.com',
    name: 'Eric Rasamimanana',
    role: 'ADMIN'
  },
  {
    email: 'tena.solution@gmail.com',
    name: 'Tena Solution',
    role: 'ADMIN'
  },
  {
    email: 'julesrandriamanantsoa@gmail.com',
    name: 'Jules Randriamanantsoa',
    role: 'ADMIN'
  },
  {
    email: 'tovoniaina.rahendrison@gmail.com',
    name: 'Tovoniaina Rahendrison',
    role: 'ADMIN'
  }
];

async function createAdminUsers() {
  try {
    console.log('🔄 Création des comptes administrateurs...');
    
    for (const adminData of adminUsers) {
      // Vérifier si l'utilisateur existe déjà
      const existingUser = await prisma.user.findUnique({
        where: { email: adminData.email }
      });

      if (existingUser) {
        console.log(`✅ ${adminData.email} existe déjà`);
        
        // Mettre à jour le rôle si nécessaire
        if (existingUser.role !== adminData.role) {
          await prisma.user.update({
            where: { email: adminData.email },
            data: { role: adminData.role }
          });
          console.log(`🔄 Rôle mis à jour pour ${adminData.email}`);
        }
        continue;
      }

      // Créer un mot de passe temporaire
      const tempPassword = 'CastCantoria2024!';
      const hashedPassword = await bcrypt.hash(tempPassword, 12);

      // Créer l'utilisateur admin
      await prisma.user.create({
        data: {
          email: adminData.email,
          name: adminData.name,
          password: hashedPassword,
          role: adminData.role,
          emailVerified: new Date(),
          member: {
            create: {
              firstName: adminData.name.split(' ')[0],
              lastName: adminData.name.split(' ').slice(1).join(' '),
              phone: '+261 XX XX XXX XX',
              address: 'Antananarivo, Madagascar',
              status: 'ACTIVE',
              joinDate: new Date(),
              membershipType: 'ADMIN'
            }
          }
        }
      });

      console.log(`✅ ${adminData.email} créé avec succès`);
      console.log(`   📧 Email: ${adminData.email}`);
      console.log(`   🔑 Mot de passe temporaire: ${tempPassword}`);
      console.log(`   👑 Rôle: ${adminData.role}`);
      console.log('   ──────────────────────────');
    }

    console.log('🎉 Tous les administrateurs ont été créés avec succès!');
    console.log('📝 Les utilisateurs doivent changer leur mot de passe à la première connexion');

  } catch (error) {
    console.error('❌ Erreur lors de la création des administrateurs:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Exécuter le script
createAdminUsers();