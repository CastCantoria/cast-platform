// backend/src/config/database.js
import { PrismaClient } from '@prisma/client';

// Créer une seule instance Prisma avec logging
const prismaInstance = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'info', 'warn', 'error'] : ['error'],
});

export { prismaInstance as prisma };

export const connectDB = async () => {
  try {
    await prismaInstance.$connect();
    console.log('✅ Database connected successfully');
    
    // Vérifier que les tables existent (méthode compatible SQLite)
    try {
      const tables = await prismaInstance.$queryRaw`
        SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'
      `;
      console.log(`📊 Database contains ${tables.length} tables:`, tables.map(t => t.name).join(', '));
    } catch (queryError) {
      console.log('📊 Database connected (table check skipped)');
    }
    
  } catch (error) {
    console.error('❌ Database connection error:', error);
    process.exit(1);
  }
};

// Gestion propre de la fermeture
process.on('beforeExit', async () => {
  await prismaInstance.$disconnect();
  console.log('📦 Database connection closed');
});

process.on('SIGINT', async () => {
  console.log('🛑 Closing database connection...');
  await prismaInstance.$disconnect();
  process.exit(0);
});

// Export par défaut pour une utilisation facile
export default prismaInstance;