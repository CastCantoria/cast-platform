import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Liste des administrateurs Cast Cantoria
const castCantoriaAdmins = [
  {
    email: 'ad-castcantoria@outlook.fr',
    name: 'Administrateur Cast Cantoria',
    userRole: 'SUPER_ADMIN',
    choraleRole: 'DIRECTEUR',
    firstName: 'Administrateur',
    lastName: 'Cast Cantoria'
  },
  {
    email: 'eric.rasamimanana@gmail.com',
    name: 'Eric Rasamimanana',
    userRole: 'ADMIN',
    choraleRole: 'CHEF_DE_CHOEUR',
    firstName: 'Eric',
    lastName: 'Rasamimanana'
  },
  {
    email: 'tena.solution@gmail.com',
    name: 'Tena Solution',
    userRole: 'ADMIN',
    choraleRole: 'CHEF_DE_PUPITRE',
    firstName: 'Tena',
    lastName: 'Solution'
  },
  {
    email: 'julesrandriamanantsoa@gmail.com',
    name: 'Jules Randriamanantsoa',
    userRole: 'ADMIN',
    choraleRole: 'MUSICIEN',
    firstName: 'Jules',
    lastName: 'Randriamanantsoa'
  },
  {
    email: 'tovoniaina.rahendrison@gmail.com',
    name: 'Tovoniaina Rahendrison',
    userRole: 'ADMIN',
    choraleRole: 'CHEF_DE_PUPITRE',
    firstName: 'Tovoniaina',
    lastName: 'Rahendrison'
  }
];

async function createAdminUsers() {
  console.log('👑 Création des administrateurs Cast Cantoria...');
  
  let createdCount = 0;
  let updatedCount = 0;

  for (const adminData of castCantoriaAdmins) {
    try {
      // Vérifier si l'utilisateur existe déjà
      const existingUser = await prisma.user.findUnique({
        where: { email: adminData.email },
        include: { member: true }
      });

      if (existingUser) {
        console.log(`✅ ${adminData.email} existe déjà`);
        
        // Mettre à jour le rôle si nécessaire
        if (existingUser.role !== adminData.userRole) {
          await prisma.user.update({
            where: { email: adminData.email },
            data: { role: adminData.userRole }
          });
          console.log(`🔄 Rôle utilisateur mis à jour pour ${adminData.email}`);
          updatedCount++;
        }
        continue;
      }

      // Créer un mot de passe temporaire sécurisé
      const tempPassword = `CastCantoria2024!`;
      const hashedPassword = await bcrypt.hash(tempPassword, 12);

      // Créer l'utilisateur admin avec le membre associé
      await prisma.user.create({
        data: {
          email: adminData.email,
          name: adminData.name,
          password: hashedPassword,
          role: adminData.userRole,
          member: {
            create: {
              firstName: adminData.firstName,
              lastName: adminData.lastName,
              phone: '+261 XX XX XXX XX',
              address: 'Antananarivo, Madagascar',
              choraleRole: adminData.choraleRole,
              joinDate: new Date(),
              favoriteVerse: 'Que tout ce qui respire loue l\'Éternel! Louez l\'Éternel! - Psaume 150:6',
              testimony: `Administrateur de Cast Cantoria - ${adminData.userRole}`,
              isActive: true
            }
          }
        }
      });

      console.log(`✅ ${adminData.email} créé avec succès`);
      console.log(`   📧 Email: ${adminData.email}`);
      console.log(`   🔑 Mot de passe temporaire: ${tempPassword}`);
      console.log(`   👑 Rôle application: ${adminData.userRole}`);
      console.log(`   🎵 Rôle chorale: ${adminData.choraleRole}`);
      console.log('   ──────────────────────────');
      createdCount++;

    } catch (error) {
      console.error(`❌ Erreur avec ${adminData.email}:`, error.message);
    }
  }

  console.log(`📊 Résumé création admins: ${createdCount} créés, ${updatedCount} mis à jour`);
  return { created: createdCount, updated: updatedCount };
}

async function createInitialAdmin() {
  console.log('🌱 Création de l\'admin principal initial...');
  
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@castcantoria.com' },
    update: {
      role: 'SUPER_ADMIN'
    },
    create: {
      email: 'admin@castcantoria.com',
      name: 'Administrateur Principal Cast Cantoria',
      password: hashedPassword,
      role: 'SUPER_ADMIN',
      member: {
        create: {
          firstName: 'Administrateur',
          lastName: 'Principal',
          phone: '+261 XX XX XXX XX',
          address: 'Antananarivo, Madagascar',
          choraleRole: 'DIRECTEUR',
          joinDate: new Date(),
          favoriteVerse: 'Chantez à l\'Éternel un cantique nouveau! - Psaume 96:1',
          testimony: 'Administrateur principal du système Cast Cantoria',
          isActive: true
        }
      }
    }
  });

  console.log(`✅ Admin principal: ${admin.email}`);
  return admin;
}

async function createSampleEvents(authorId) {
  console.log('📅 Création d\'événements de test...');
  
  const events = await prisma.event.createMany({
    data: [
      {
        title: 'Concert de Printemps Sacré',
        description: 'Un magnifique concert mettant en valeur nos plus belles pièces chorales pour célébrer le printemps et la résurrection.',
        date: new Date('2024-10-20T20:00:00'),
        location: 'Cathédrale Saint-Louis, Tananarive',
        imageUrl: '/images/concert1.jpg',
        authorId: authorId
      },
      {
        title: 'Festival de Musique Sacrée de Madagascar',
        description: 'Participation au festival annuel de musique sacrée avec un programme spécial Cast Cantoria.',
        date: new Date('2024-11-15T19:30:00'),
        location: 'Basilique Saint-Pierre, Antsirabe',
        imageUrl: '/images/chorale-1.jpg',
        authorId: authorId
      }
    ]
  });

  console.log(`✅ ${events.count} événements créés`);
  return events;
}

async function main() {
  console.log('🚀 DÉBUT DU SEED COMPLET CAST CANTORIA');
  console.log('========================================');
  
  try {
    // 1. Créer l'admin principal
    const mainAdmin = await createInitialAdmin();
    
    // 2. Créer les 5 administrateurs Cast Cantoria
    const adminResults = await createAdminUsers();
    
    // 3. Créer les données de test
    const events = await createSampleEvents(mainAdmin.id);

    console.log('\n🎉 SEED TERMINÉ AVEC SUCCÈS !');
    console.log('📊 RÉCAPITULATIF DES DONNÉES CRÉÉES:');
    console.log(`   👑 Administrateurs: ${adminResults.created + 1}`);
    console.log(`   📅 Événements: ${events.count}`);
    console.log('\n🔐 INFORMATIONS DE CONNEXION:');
    console.log('   Super Admin: ad-castcantoria@outlook.fr / CastCantoria2024!');
    console.log('   Autres admins: CastCantoria2024!');
    console.log('\n⚠️  IMPORTANT: Changez les mots de passe après la première connexion!');

  } catch (error) {
    console.error('❌ ERREUR LORS DU SEED:', error);
    throw error;
  }
}

// Exécution du script
main()
  .catch((e) => {
    console.error('💥 Échec du seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log('\n🔚 Connexion à la base de données fermée.');
  });