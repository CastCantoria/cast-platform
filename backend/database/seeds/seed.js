// backend/database/seeds/seed.js
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
// Ajoutez au début du fichier, après les imports :
import { connectDB } from './config/database.js';

const prisma = new PrismaClient();
// Connexion à la base de données
connectDB().then(() => {
  console.log('✅ Database connection established');
}).catch((error) => {
  console.error('❌ Failed to connect to database:', error);
  process.exit(1);
});

async function main() {
  console.log('🌱 Starting seed database...');
  
  try {
    // Vérifier la connexion
    await prisma.$connect();
    console.log('✅ Database connected for seeding');
    
    // Nettoyer la base (seulement en développement)
    if (process.env.NODE_ENV === 'development') {
      console.log('🧹 Cleaning database (development mode)...');
      await prisma.media.deleteMany();
      await prisma.event.deleteMany();
      await prisma.post.deleteMany();
      await prisma.member.deleteMany();
      await prisma.user.deleteMany();
    }
    
    // Créer les administrateurs
    console.log('👑 Creating admin accounts...');
    
    const adminUsers = [
      {
        email: 'ad-castcantoria@outlook.fr',
        password: 'CastCantoria2024!',
        name: 'C.A.S.T. Super Admin',
        role: 'SUPER_ADMIN',
        member: {
          firstName: 'Super',
          lastName: 'Admin',
          choraleRole: 'DIRECTEUR',
          phone: '+261 34 07 004 05'
        }
      },
      {
        email: 'admin1@castcantoria.org',
        password: 'Admin123!',
        name: 'Admin One',
        role: 'ADMIN',
        member: {
          firstName: 'Admin',
          lastName: 'One',
          choraleRole: 'CHEF_DE_CHOEUR',
          phone: '+261 34 00 000 01'
        }
      },
      {
        email: 'admin2@castcantoria.org', 
        password: 'Admin123!',
        name: 'Admin Two',
        role: 'ADMIN',
        member: {
          firstName: 'Admin',
          lastName: 'Two',
          choraleRole: 'ACCOMPAGNATEUR',
          phone: '+261 34 00 000 02'
        }
      },
      {
        email: 'admin3@castcantoria.org',
        password: 'Admin123!',
        name: 'Admin Three',
        role: 'ADMIN',
        member: {
          firstName: 'Admin',
          lastName: 'Three',
          choraleRole: 'SECRETAIRE',
          phone: '+261 34 00 000 03'
        }
      },
      {
        email: 'admin4@castcantoria.org',
        password: 'Admin123!',
        name: 'Admin Four',
        role: 'ADMIN',
        member: {
          firstName: 'Admin',
          lastName: 'Four',
          choraleRole: 'TRESORIER',
          phone: '+261 34 00 000 04'
        }
      }
    ];
    
    for (const adminData of adminUsers) {
      const existingUser = await prisma.user.findUnique({
        where: { email: adminData.email }
      });
      
      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(adminData.password, 12);
        
        await prisma.user.create({
          data: {
            email: adminData.email,
            password: hashedPassword,
            name: adminData.name,
            role: adminData.role,
            member: {
              create: {
                firstName: adminData.member.firstName,
                lastName: adminData.member.lastName,
                choraleRole: adminData.member.choraleRole,
                phone: adminData.member.phone || '',
                joinDate: new Date(),
                isActive: true
              }
            }
          }
        });
        console.log(`✅ Created admin: ${adminData.email}`);
      } else {
        console.log(`⚠️ Admin already exists: ${adminData.email}`);
      }
    }
    
    // Créer des événements de test
    console.log('📅 Creating sample events...');
    
    const adminUser = await prisma.user.findFirst({
      where: { role: 'SUPER_ADMIN' }
    });
    
    if (adminUser) {
      const sampleEvents = [
        {
          title: "Concert de Printemps",
          description: "Un concert célébrant l'arrivée du printemps avec des œuvres sacrées et classiques. Au programme : Mozart, Bach et des compositions traditionnelles malgaches.",
          date: new Date('2024-04-15T20:00:00'),
          location: "Église Saint-Pierre, Antananarivo",
          imageUrl: "/images/concert1.jpg"
        },
        {
          title: "Festival de Musique Sacrée",
          description: "Participation au festival annuel de musique sacrée de Madagascar. Une occasion unique de découvrir les chorales de toute l'île.", 
          date: new Date('2024-05-20T19:30:00'),
          location: "Cathédrale d'Andohalo, Antananarivo",
          imageUrl: "/images/concert2.jpg"
        },
        {
          title: "Messe de Noël Solennelle",
          description: "Célébration spéciale de Noël avec la chorale C.A.S.T. Cantoria. Chants traditionnels de Noël et polyphonies sacrées.",
          date: new Date('2024-12-24T22:00:00'),
          location: "Cathédrale Catholique, Analakely",
          imageUrl: "/images/concert3.jpg"
        }
      ];
      
      for (const eventData of sampleEvents) {
        const existingEvent = await prisma.event.findFirst({
          where: { title: eventData.title }
        });
        
        if (!existingEvent) {
          await prisma.event.create({
            data: {
              ...eventData,
              authorId: adminUser.id
            }
          });
          console.log(`✅ Created event: ${eventData.title}`);
        } else {
          console.log(`⚠️ Event already exists: ${eventData.title}`);
        }
      }
    }
    
    // Créer des médias de démonstration
    console.log('🖼️ Creating sample media...');
    
    if (adminUser) {
      const sampleMedia = [
        {
          title: "Répétition Chorale",
          description: "Séance de répétition des sopranos et altos",
          url: "/images/gallery/repetition1.jpg",
          type: "IMAGE"
        },
        {
          title: "Concert en Cathédrale",
          description: "Performance lors du concert de Pâques",
          url: "/images/gallery/concert-cathedrale.jpg", 
          type: "IMAGE"
        }
      ];
      
      for (const mediaData of sampleMedia) {
        const existingMedia = await prisma.media.findFirst({
          where: { title: mediaData.title }
        });
        
        if (!existingMedia) {
          await prisma.media.create({
            data: {
              ...mediaData,
              uploadedById: adminUser.id
            }
          });
          console.log(`✅ Created media: ${mediaData.title}`);
        }
      }
    }
    
    console.log('🎉 Seed completed successfully!');
    console.log('📊 Summary:');
    console.log(`- Admins: ${await prisma.user.count({ where: { role: { in: ['ADMIN', 'SUPER_ADMIN'] } } })}`);
    console.log(`- Events: ${await prisma.event.count()}`);
    console.log(`- Media: ${await prisma.media.count()}`);
    
  } catch (error) {
    console.error('❌ Seed error:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error('❌ Fatal seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });