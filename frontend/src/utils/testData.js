// Données de test pour le développement
export const testMembers = [
  {
    id: '1',
    name: 'Marie Dubois',
    email: 'marie.dubois@castcantoria.fr',
    phone: '01 23 45 67 89',
    role: 'choriste',
    voice: 'Soprano',
    instrument: 'Piano',
    status: 'active',
    photoURL: null,
    createdAt: { toDate: () => new Date('2024-01-15') }
  },
  {
    id: '2', 
    name: 'Jean Martin',
    email: 'jean.martin@castcantoria.fr',
    phone: '01 34 56 78 90',
    role: 'chef_de_choeur',
    voice: 'Baryton',
    instrument: null,
    status: 'active',
    photoURL: null,
    createdAt: { toDate: () => new Date('2024-01-10') }
  },
  {
    id: '3',
    name: 'Sophie Lambert',
    email: 'sophie.lambert@castcantoria.fr',
    phone: '01 45 67 89 01',
    role: 'accompagnateur',
    voice: 'Alto',
    instrument: 'Violon',
    status: 'pending',
    photoURL: null,
    createdAt: { toDate: () => new Date('2024-01-20') }
  },
  {
    id: '4',
    name: 'Pierre Moreau',
    email: 'pierre.moreau@castcantoria.fr',
    phone: '01 56 78 90 12',
    role: 'tresorier',
    voice: 'Ténor',
    instrument: null,
    status: 'active',
    photoURL: null,
    createdAt: { toDate: () => new Date('2024-01-05') }
  },
  {
    id: '5',
    name: 'Alice Bernard',
    email: 'alice.bernard@castcantoria.fr',
    phone: '01 67 89 01 23',
    role: 'secretaire',
    voice: 'Soprano',
    instrument: 'Flûte',
    status: 'inactive',
    photoURL: null,
    createdAt: { toDate: () => new Date('2024-01-25') }
  }
];

// Fonction pour peupler la base de données avec des données de test
export const populateTestData = async (membersService) => {
  try {
    console.log('🚀 Début du peuplement des données de test...');
    
    for (const memberData of testMembers) {
      // Supprimer l'id pour la création
      const { id, ...data } = memberData;
      const result = await membersService.createMember(data);
      
      if (result.error) {
        console.error(`❌ Erreur création ${memberData.name}:`, result.error);
      } else {
        console.log(`✅ ${memberData.name} créé avec ID:`, result.memberId);
      }
    }
    
    console.log('🎉 Peuplement des données de test terminé!');
    return { success: true, count: testMembers.length };
  } catch (error) {
    console.error('❌ Erreur lors du peuplement:', error);
    return { success: false, error: error.message };
  }
};