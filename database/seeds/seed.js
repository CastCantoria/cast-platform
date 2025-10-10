import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Début du seed de la base de données...');

  // Créer l'admin principal
  const hashedPassword = await bcrypt.hash('admin123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@r500b.com' },
    update: {},
    create: {
      email: 'admin@r500b.com',
      name: 'Administrateur Principal',
      password: hashedPassword,
      role: 'ADMIN'
    }
  });

  // Créer quelques événements de test
  const events = await prisma.event.createMany({
    data: [
      {
        title: 'Concert de Printemps',
        description: 'Un magnifique concert mettant en valeur nos plus belles pièces chorales pour célébrer le printemps.',
        date: new Date('2024-04-15T20:00:00'),
        location: 'Église Saint-Germain, Paris',
        authorId: admin.id
      },
      {
        title: 'Festival de Musique Sacrée',
        description: 'Participation au festival annuel de musique sacrée avec un répertoire spécialement préparé.',
        date: new Date('2024-06-22T19:30:00'),
        location: 'Cathédrale Notre-Dame, Chartres',
        authorId: admin.id
      }
    ]
  });

  // Créer quelques posts de test
  const posts = await prisma.post.createMany({
    data: [
      {
        title: 'Bienvenue sur notre nouveau site',
        content: 'Nous sommes ravis de vous présenter notre nouveau site web...',
        excerpt: 'Découvrez les nouvelles fonctionnalités de notre site',
        slug: 'bienvenue-nouveau-site',
        published: true,
        authorId: admin.id,
        tags: ['annonce', 'site web']
      }
    ]
  });

  console.log('✅ Seed terminé avec succès !');
  console.log(`📊 Données créées:`);
  console.log(`   - 1 utilisateur admin`);
  console.log(`   - ${events.count} événements`);
  console.log(`   - ${posts.count} articles`);
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });