// Script de diagnostic pour vérifier les exports
export const checkExports = async () => {
  try {
    console.log('🔍 Diagnostic des exports...');
    
    // Test api.js
    try {
      const apiModule = await import('../services/api.js');
      console.log('✅ api.js chargé avec succès');
      console.log('📦 Exports disponibles dans api.js:');
      
      const exports = Object.keys(apiModule);
      const importantExports = [
        'deleteMember', 'getAllMembers', 'createMember', 
        'updateMember', 'membersAPI', 'eventsAPI'
      ];
      
      importantExports.forEach(exp => {
        console.log(`   ${exp}: ${exports.includes(exp) ? '✅' : '❌'}`);
      });
      
      console.log('   Total exports:', exports.length);
      console.log('   Liste complète:', exports);
      
    } catch (apiError) {
      console.error('❌ Erreur chargement api.js:', apiError);
    }
    
    // Test membersService.js
    try {
      const membersModule = await import('../services/membersService.js');
      console.log('✅ membersService.js chargé avec succès');
      console.log('📦 Exports disponibles dans membersService.js:');
      
      const membersExports = Object.keys(membersModule);
      const importantMembersExports = [
        'deleteMember', 'getAllMembers', 'createMember', 
        'updateMember', 'membersService'
      ];
      
      importantMembersExports.forEach(exp => {
        console.log(`   ${exp}: ${membersExports.includes(exp) ? '✅' : '❌'}`);
      });
      
    } catch (membersError) {
      console.error('❌ Erreur chargement membersService.js:', membersError);
    }
    
    return true;
  } catch (error) {
    console.error('❌ Erreur diagnostic général:', error);
    return false;
  }
};

// Fonction pour tester les appels API
export const testAPICalls = async () => {
  try {
    console.log('🧪 Test des appels API...');
    
    const { getAllMembers, deleteMember, membersService } = await import('../services/membersService.js');
    
    // Test getAllMembers
    console.log('📋 Test getAllMembers...');
    const membersResult = await getAllMembers();
    console.log('✅ getAllMembers:', membersResult.members?.length || 0, 'membres');
    
    // Test membersService
    console.log('📋 Test membersService.getAllMembers...');
    const serviceResult = await membersService.getAllMembers();
    console.log('✅ membersService.getAllMembers:', serviceResult.members?.length || 0, 'membres');
    
    return {
      getAllMembers: membersResult,
      serviceGetAllMembers: serviceResult
    };
    
  } catch (error) {
    console.error('❌ Erreur test API:', error);
    return { error: error.message };
  }
};

// Exécuter dans la console du navigateur :
// import('./src/utils/debugExports.js').then(m => m.checkExports())
// import('./src/utils/debugExports.js').then(m => m.testAPICalls())