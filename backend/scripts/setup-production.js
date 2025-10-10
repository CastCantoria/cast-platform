// backend/scripts/setup-production.js
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function setupProduction() {
  try {
    console.log('🚀 Setting up production database...');
    
    // Vérifier la connexion
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Vérifier les tables
    try {
      const tables = await prisma.$queryRaw`
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public'
      `;
      console.log('📊 Existing tables:', tables.map(t => t.table_name));
    } catch (error) {
      console.log('📊 Table check skipped (might be first setup)');
    }
    
    // Vérifier/Créer les administrateurs
    const adminEmail = 'ad-castcantoria@outlook.fr';
    const existingAdmin = await prisma.user.findUnique({
      where: { email: adminEmail }
    });
    
    if (!existingAdmin) {
      console.log('👑 Creating super admin account...');
      const hashedPassword = await bcrypt.hash('CastCantoria2024!', 12);
      
      await prisma.user.create({
        data: {
          email: adminEmail,
          password: hashedPassword,
          name: 'C.A.S.T. Super Admin',
          role: 'SUPER_ADMIN',
          member: {
            create: {
              firstName: 'Super',
              lastName: 'Admin',
              choraleRole: 'DIRECTEUR',
              joinDate: new Date(),
              isActive: true,
              phone: '+261 34 07 004 05'
            }
          }
        }
      });
      console.log('✅ Super admin created successfully');
    } else {
      console.log('✅ Super admin already exists');
    }
    
    // Vérifier le nombre d'utilisateurs
    const userCount = await prisma.user.count();
    console.log(`📊 Total users in database: ${userCount}`);
    
    console.log('🎉 Production setup completed successfully!');
    
  } catch (error) {
    console.error('❌ Production setup error:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

setupProduction();