import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc, 
  doc, 
  updateDoc, 
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db, auth } from './firebase';

// Service dédié aux membres
export const membersService = {
  // Récupérer tous les membres
  getAllMembers: async () => {
    try {
      const membersRef = collection(db, 'members');
      const q = query(membersRef, orderBy('name', 'asc'));
      const querySnapshot = await getDocs(q);
      
      const members = [];
      querySnapshot.forEach((doc) => {
        members.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { members, error: null };
    } catch (error) {
      console.error('❌ Erreur récupération membres:', error);
      return { members: [], error: error.message };
    }
  },

  // Récupérer un membre par ID
  getMemberById: async (memberId) => {
    try {
      const memberRef = doc(db, 'members', memberId);
      const memberSnap = await getDoc(memberRef);
      
      if (memberSnap.exists()) {
        return { member: { id: memberSnap.id, ...memberSnap.data() }, error: null };
      } else {
        return { member: null, error: 'Membre non trouvé' };
      }
    } catch (error) {
      console.error('❌ Erreur récupération membre:', error);
      return { member: null, error: error.message };
    }
  },

  // Créer un nouveau membre
  createMember: async (memberData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      const membersRef = collection(db, 'members');
      const newMember = {
        ...memberData,
        createdAt: Timestamp.now(),
        createdBy: auth.currentUser.uid,
        updatedAt: Timestamp.now()
      };

      const docRef = await addDoc(membersRef, newMember);
      return { memberId: docRef.id, error: null };
    } catch (error) {
      console.error('❌ Erreur création membre:', error);
      return { memberId: null, error: error.message };
    }
  },

  // Mettre à jour un membre
  updateMember: async (memberId, memberData) => {
    try {
      const memberRef = doc(db, 'members', memberId);
      await updateDoc(memberRef, {
        ...memberData,
        updatedAt: Timestamp.now()
      });
      
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur mise à jour membre:', error);
      return { error: error.message };
    }
  },

  // Supprimer un membre
  deleteMember: async (memberId) => {
    try {
      const memberRef = doc(db, 'members', memberId);
      await deleteDoc(memberRef);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur suppression membre:', error);
      return { error: error.message };
    }
  },

  // Rechercher des membres
  searchMembers: async (searchTerm) => {
    try {
      const membersRef = collection(db, 'members');
      const q = query(
        membersRef,
        where('name', '>=', searchTerm),
        where('name', '<=', searchTerm + '\uf8ff')
      );
      
      const querySnapshot = await getDocs(q);
      const members = [];
      querySnapshot.forEach((doc) => {
        members.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { members, error: null };
    } catch (error) {
      console.error('❌ Erreur recherche membres:', error);
      return { members: [], error: error.message };
    }
  }
};

// Exports individuels pour compatibilité
export const deleteMember = membersService.deleteMember;
export const createMember = membersService.createMember;
export const updateMember = membersService.updateMember;
export const getAllMembers = membersService.getAllMembers;
export const getMemberById = membersService.getMemberById;
export const searchMembers = membersService.searchMembers;

export default membersService;