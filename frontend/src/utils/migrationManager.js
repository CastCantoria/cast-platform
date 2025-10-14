import { membersService } from '../services/membersService';
import { testMembers } from './testData';

export class MigrationManager {
  static async checkDatabaseStatus() {
    try {
      console.log('🔍 Vérification du statut de la base de données...');
      
      // Vérifier la connexion Firestore
      const membersResult = await membersService.getAllMembers();
      
      console.log('✅ Connexion Firestore établie');
      console.log(`📊 ${membersResult.members.length} membres trouvés`);
      
      return {
        connected: true,
        membersCount: membersResult.members.length,
        hasData: membersResult.members.length > 0
      };
      
    } catch (error) {
      console.error('❌ Erreur vérification base de données:', error);
      return {
        connected: false,
        error: error.message,
        membersCount: 0,
        hasData: false
      };
    }
  }

  static async populateWithTestData() {
    try {
      console.log('🚀 Début du peuplement avec données de test...');
      
      const status = await this.checkDatabaseStatus();
      
      if (!status.connected) {
        throw new Error('Base de données non accessible');
      }
      
      if (status.hasData) {
        const confirm = window.confirm(
          `La base contient déjà ${status.membersCount} membres. Voulez-vous ajouter les données de test supplémentaires ?`
        );
        
        if (!confirm) {
          console.log('❌ Peuplement annulé par l\'utilisateur');
          return { success: false, cancelled: true };
        }
      }
      
      let createdCount = 0;
      let errorCount = 0;
      
      for (const memberData of testMembers) {
        const { id, ...data } = memberData;
        
        try {
          const result = await membersService.createMember(data);
          
          if (result.error) {
            console.error(`❌ Erreur création ${memberData.name}:`, result.error);
            errorCount++;
          } else {
            console.log(`✅ ${memberData.name} créé avec ID:`, result.memberId);
            createdCount++;
          }
        } catch (error) {
          console.error(`❌ Erreur création ${memberData.name}:`, error);
          errorCount++;
        }
      }
      
      console.log(`🎉 Peuplement terminé: ${createdCount} créés, ${errorCount} erreurs`);
      
      return {
        success: true,
        created: createdCount,
        errors: errorCount,
        total: testMembers.length
      };
      
    } catch (error) {
      console.error('❌ Erreur lors du peuplement:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  static async clearTestData() {
    try {
      const confirm = window.confirm(
        'Êtes-vous sûr de vouloir supprimer TOUS les membres ? Cette action est irréversible.'
      );
      
      if (!confirm) {
        return { success: false, cancelled: true };
      }
      
      const membersResult = await membersService.getAllMembers();
      
      if (membersResult.error) {
        throw new Error(membersResult.error);
      }
      
      let deletedCount = 0;
      let errorCount = 0;
      
      for (const member of membersResult.members) {
        try {
          const result = await membersService.deleteMember(member.id);
          
          if (result.error) {
            console.error(`❌ Erreur suppression ${member.name}:`, result.error);
            errorCount++;
          } else {
            console.log(`✅ ${member.name} supprimé`);
            deletedCount++;
          }
        } catch (error) {
          console.error(`❌ Erreur suppression ${member.name}:`, error);
          errorCount++;
        }
      }
      
      console.log(`🗑️ Nettoyage terminé: ${deletedCount} supprimés, ${errorCount} erreurs`);
      
      return {
        success: true,
        deleted: deletedCount,
        errors: errorCount
      };
      
    } catch (error) {
      console.error('❌ Erreur lors du nettoyage:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

// Utilisation dans la console :
// import('./src/utils/migrationManager.js').then(m => m.MigrationManager.checkDatabaseStatus())
// import('./src/utils/migrationManager.js').then(m => m.MigrationManager.populateWithTestData())
// import('./src/utils/migrationManager.js').then(m => m.MigrationManager.clearTestData())