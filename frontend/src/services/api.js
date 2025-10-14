import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  getDocs, 
  getDoc, 
  doc, 
  updateDoc, 
  deleteDoc,
  setDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { auth, db, storage } from './firebase';
import { DataValidators } from '../utils/firebaseSchema';

// Configuration du provider Google
const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('profile');
googleProvider.addScope('email');

// ==================== AUTHENTIFICATION ====================

// Inscription avec email/mot de passe
export const registerUser = async (email, password, userData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (userData.displayName) {
      await updateProfile(user, {
        displayName: userData.displayName
      });
    }

    return { user, error: null };
  } catch (error) {
    console.error('❌ Erreur inscription:', error);
    
    let errorMessage = 'Erreur lors de la création du compte';
    switch (error.code) {
      case 'auth/email-already-in-use':
        errorMessage = 'Cet email est déjà utilisé';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Email invalide';
        break;
      case 'auth/weak-password':
        errorMessage = 'Le mot de passe est trop faible';
        break;
      default:
        errorMessage = error.message;
    }
    
    return { user: null, error: errorMessage };
  }
};

// Connexion avec email/mot de passe
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user, error: null };
  } catch (error) {
    console.error('❌ Erreur connexion:', error);
    
    let errorMessage = 'Erreur de connexion';
    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'Aucun compte trouvé avec cet email';
        break;
      case 'auth/wrong-password':
        errorMessage = 'Mot de passe incorrect';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Email invalide';
        break;
      case 'auth/too-many-requests':
        errorMessage = 'Trop de tentatives. Réessayez plus tard';
        break;
      default:
        errorMessage = error.message;
    }
    
    return { user: null, error: errorMessage };
  }
};

// Connexion avec Google
export const loginWithGoogle = async () => {
  try {
    console.log('🔄 Début authentification Google...');
    
    const result = await signInWithPopup(auth, googleProvider);
    
    if (result && result.user) {
      console.log('✅ Connexion Google réussie:', result.user);
      
      const userData = {
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName,
        photoURL: result.user.photoURL,
        emailVerified: result.user.emailVerified
      };
      
      return { user: userData, error: null };
    } else {
      throw new Error('Aucun utilisateur retourné par Google');
    }
    
  } catch (error) {
    console.error('❌ Erreur connexion Google:', error);
    
    let errorMessage = 'Erreur de connexion Google';
    switch (error.code) {
      case 'auth/popup-blocked':
        errorMessage = 'La popup a été bloquée. Autorisez les popups pour ce site.';
        break;
      case 'auth/popup-closed-by-user':
        errorMessage = 'Vous avez fermé la fenêtre de connexion.';
        break;
      case 'auth/cancelled-popup-request':
        errorMessage = 'Connexion annulée.';
        break;
      case 'auth/account-exists-with-different-credential':
        errorMessage = 'Un compte existe déjà avec cet email.';
        break;
      case 'auth/network-request-failed':
        errorMessage = 'Erreur réseau. Vérifiez votre connexion.';
        break;
      default:
        errorMessage = `Erreur de connexion: ${error.message}`;
    }
    
    return { user: null, error: errorMessage };
  }
};

// Déconnexion
export const logoutUser = async () => {
  try {
    await signOut(auth);
    return { error: null };
  } catch (error) {
    console.error('❌ Erreur déconnexion:', error);
    return { error: error.message };
  }
};

// Réinitialisation mot de passe
export const resetPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { error: null };
  } catch (error) {
    console.error('❌ Erreur reset password:', error);
    
    let errorMessage = 'Erreur lors de la réinitialisation';
    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'Aucun compte trouvé avec cet email';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Email invalide';
        break;
      default:
        errorMessage = error.message;
    }
    
    return { error: errorMessage };
  }
};

// Vérifier l'état de l'authentification
export const getCurrentUser = () => {
  return new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      unsubscribe();
      resolve(user);
    });
  });
};

// ==================== USERS API ====================

// Déclaration avec const (pas export const)
const usersAPI = {
  // Créer un profil utilisateur
  createUserProfile: async (userData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      const userRef = doc(db, 'users', auth.currentUser.uid);
      const userProfile = {
        uid: auth.currentUser.uid,
        email: auth.currentUser.email,
        displayName: auth.currentUser.displayName || userData.displayName,
        photoURL: auth.currentUser.photoURL || userData.photoURL,
        role: 'member', // Rôle par défaut
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
        ...userData
      };

      await setDoc(userRef, userProfile);
      console.log('✅ Profil utilisateur créé:', auth.currentUser.uid);
      return { user: userProfile, error: null };
    } catch (error) {
      console.error('❌ Erreur création profil utilisateur:', error);
      return { user: null, error: error.message };
    }
  },

  // Récupérer le profil utilisateur
  getUserProfile: async (userId = null) => {
    try {
      const targetUserId = userId || auth.currentUser?.uid;
      if (!targetUserId) {
        throw new Error('Utilisateur non connecté');
      }

      const userRef = doc(db, 'users', targetUserId);
      const userSnap = await getDoc(userRef);
      
      if (userSnap.exists()) {
        return { user: { id: userSnap.id, ...userSnap.data() }, error: null };
      } else {
        return { user: null, error: 'Profil utilisateur non trouvé' };
      }
    } catch (error) {
      console.error('❌ Erreur récupération profil utilisateur:', error);
      return { user: null, error: error.message };
    }
  },

  // Mettre à jour le profil utilisateur
  updateUserProfile: async (userData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      const userRef = doc(db, 'users', auth.currentUser.uid);
      await updateDoc(userRef, {
        ...userData,
        updatedAt: Timestamp.now()
      });
      
      console.log('✅ Profil utilisateur mis à jour:', auth.currentUser.uid);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur mise à jour profil:', error);
      return { error: error.message };
    }
  },

  // Mettre à jour le rôle d'un utilisateur (admin seulement)
  updateUserRole: async (userId, newRole) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier que l'utilisateur actuel est admin
      const currentUserProfile = await usersAPI.getUserProfile();
      if (currentUserProfile.user?.role !== 'admin') {
        throw new Error('Permissions insuffisantes. Rôle admin requis.');
      }

      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        role: newRole,
        updatedAt: Timestamp.now()
      });
      
      console.log('✅ Rôle utilisateur mis à jour:', userId, '->', newRole);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur mise à jour rôle:', error);
      return { error: error.message };
    }
  },

  // Vérifier les permissions
  checkPermissions: async () => {
    try {
      const userProfile = await usersAPI.getUserProfile();
      
      if (userProfile.error || !userProfile.user) {
        return { 
          isAuthenticated: false, 
          isAdmin: false, 
          isModerator: false,
          role: null 
        };
      }

      const role = userProfile.user.role;
      return {
        isAuthenticated: true,
        isAdmin: role === 'admin',
        isModerator: ['admin', 'moderator'].includes(role),
        role: role
      };
    } catch (error) {
      console.error('❌ Erreur vérification permissions:', error);
      return { 
        isAuthenticated: false, 
        isAdmin: false, 
        isModerator: false,
        role: null 
      };
    }
  },

  // Récupérer tous les utilisateurs (admin seulement)
  getAllUsers: async () => {
    try {
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isAdmin) {
        throw new Error('Permissions insuffisantes. Rôle admin requis.');
      }

      const usersRef = collection(db, 'users');
      const q = query(usersRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const users = [];
      querySnapshot.forEach((doc) => {
        users.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { users, error: null };
    } catch (error) {
      console.error('❌ Erreur récupération utilisateurs:', error);
      return { users: [], error: error.message };
    }
  }
};

// ==================== EVENTS API ====================

const eventsAPI = {
  getAllEvents: async () => {
    try {
      const eventsRef = collection(db, 'events');
      const q = query(eventsRef, orderBy('date', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const events = [];
      querySnapshot.forEach((doc) => {
        events.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { events, error: null };
    } catch (error) {
      console.error('❌ Erreur récupération événements:', error);
      return { events: [], error: error.message };
    }
  },

  getUpcomingEvents: async (limitCount = 3) => {
    try {
      const eventsRef = collection(db, 'events');
      const q = query(
        eventsRef, 
        where('date', '>=', Timestamp.now()),
        orderBy('date', 'asc'),
        limit(limitCount)
      );
      
      const querySnapshot = await getDocs(q);
      const events = [];
      querySnapshot.forEach((doc) => {
        events.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { events, error: null };
    } catch (error) {
      console.error('❌ Erreur récupération événements à venir:', error);
      return { events: [], error: error.message };
    }
  },

  getEventById: async (eventId) => {
    try {
      const eventRef = doc(db, 'events', eventId);
      const eventSnap = await getDoc(eventRef);
      
      if (eventSnap.exists()) {
        return { event: { id: eventSnap.id, ...eventSnap.data() }, error: null };
      } else {
        return { event: null, error: 'Événement non trouvé' };
      }
    } catch (error) {
      console.error('❌ Erreur récupération événement:', error);
      return { event: null, error: error.message };
    }
  },

  createEvent: async (eventData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      // Valider les données
      const validation = DataValidators.validateEvent(eventData);
      if (!validation.isValid) {
        throw new Error(`Données invalides: ${validation.errors.join(', ')}`);
      }

      const eventsRef = collection(db, 'events');
      const newEvent = {
        ...eventData,
        createdAt: Timestamp.now(),
        createdBy: auth.currentUser.uid,
        updatedAt: Timestamp.now()
      };

      const docRef = await addDoc(eventsRef, newEvent);
      console.log('✅ Événement créé:', docRef.id);
      return { eventId: docRef.id, error: null };
    } catch (error) {
      console.error('❌ Erreur création événement:', error);
      return { eventId: null, error: error.message };
    }
  },

  updateEvent: async (eventId, eventData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      const eventRef = doc(db, 'events', eventId);
      await updateDoc(eventRef, {
        ...eventData,
        updatedAt: Timestamp.now()
      });
      
      console.log('✅ Événement mis à jour:', eventId);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur mise à jour événement:', error);
      return { error: error.message };
    }
  },

  deleteEvent: async (eventId) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      const eventRef = doc(db, 'events', eventId);
      await deleteDoc(eventRef);
      
      console.log('✅ Événement supprimé:', eventId);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur suppression événement:', error);
      return { error: error.message };
    }
  }
};

// ==================== MEDIA API ====================

const mediaAPI = {
  uploadFile: async (file, folder = 'media') => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      const fileRef = ref(storage, `${folder}/${Date.now()}_${file.name}`);
      const snapshot = await uploadBytes(fileRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      
      // Créer un enregistrement dans Firestore
      const mediaRef = collection(db, 'media');
      const mediaData = {
        name: file.name,
        type: file.type.startsWith('image/') ? 'image' : 
              file.type.startsWith('video/') ? 'video' : 
              file.type.startsWith('audio/') ? 'audio' : 'document',
        url: downloadURL,
        size: file.size,
        ownerId: auth.currentUser.uid,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };

      const docRef = await addDoc(mediaRef, mediaData);
      
      console.log('✅ Fichier uploadé:', docRef.id);
      return { 
        url: downloadURL, 
        mediaId: docRef.id,
        error: null 
      };
    } catch (error) {
      console.error('❌ Erreur upload fichier:', error);
      return { url: null, mediaId: null, error: error.message };
    }
  },

  deleteFile: async (fileUrl, mediaId = null) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      
      // Si un mediaId est fourni, vérifier la propriété ou les permissions
      if (mediaId) {
        const mediaRef = doc(db, 'media', mediaId);
        const mediaSnap = await getDoc(mediaRef);
        
        if (mediaSnap.exists()) {
          const mediaData = mediaSnap.data();
          // L'utilisateur peut supprimer son propre média ou être modérateur
          if (mediaData.ownerId !== auth.currentUser.uid && !permissions.isModerator) {
            throw new Error('Permissions insuffisantes');
          }
          
          // Supprimer l'enregistrement Firestore
          await deleteDoc(mediaRef);
        }
      }

      // Supprimer le fichier du storage
      const fileRef = ref(storage, fileUrl);
      await deleteObject(fileRef);
      
      console.log('✅ Fichier supprimé:', fileUrl);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur suppression fichier:', error);
      return { error: error.message };
    }
  },

  getAllMedia: async () => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      const mediaRef = collection(db, 'media');
      const q = query(mediaRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const media = [];
      querySnapshot.forEach((doc) => {
        media.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { media, error: null };
    } catch (error) {
      console.error('❌ Erreur récupération médias:', error);
      return { media: [], error: error.message };
    }
  },

  getUserMedia: async (userId = null) => {
    try {
      const targetUserId = userId || auth.currentUser?.uid;
      if (!targetUserId) {
        throw new Error('Utilisateur non connecté');
      }

      const mediaRef = collection(db, 'media');
      const q = query(
        mediaRef, 
        where('ownerId', '==', targetUserId),
        orderBy('createdAt', 'desc')
      );
      
      const querySnapshot = await getDocs(q);
      const media = [];
      querySnapshot.forEach((doc) => {
        media.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { media, error: null };
    } catch (error) {
      console.error('❌ Erreur récupération médias utilisateur:', error);
      return { media: [], error: error.message };
    }
  }
};

// ==================== MEMBERS API ====================

const membersAPI = {
  getAllMembers: async () => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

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

  getMemberById: async (memberId) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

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

  createMember: async (memberData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      // Valider les données
      const validation = DataValidators.validateMember(memberData);
      if (!validation.isValid) {
        throw new Error(`Données invalides: ${validation.errors.join(', ')}`);
      }

      const membersRef = collection(db, 'members');
      const newMember = {
        ...memberData,
        createdAt: Timestamp.now(),
        createdBy: auth.currentUser.uid,
        updatedAt: Timestamp.now()
      };

      const docRef = await addDoc(membersRef, newMember);
      console.log('✅ Membre créé:', docRef.id);
      return { memberId: docRef.id, error: null };
    } catch (error) {
      console.error('❌ Erreur création membre:', error);
      return { memberId: null, error: error.message };
    }
  },

  updateMember: async (memberId, memberData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      const memberRef = doc(db, 'members', memberId);
      await updateDoc(memberRef, {
        ...memberData,
        updatedAt: Timestamp.now()
      });
      
      console.log('✅ Membre mis à jour:', memberId);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur mise à jour membre:', error);
      return { error: error.message };
    }
  },

  deleteMember: async (memberId) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      const memberRef = doc(db, 'members', memberId);
      await deleteDoc(memberRef);
      
      console.log('✅ Membre supprimé:', memberId);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur suppression membre:', error);
      return { error: error.message };
    }
  },

  searchMembers: async (searchTerm) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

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

// ==================== POSTS API ====================

const postsAPI = {
  getAllPosts: async () => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      const postsRef = collection(db, 'posts');
      const q = query(postsRef, orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      const posts = [];
      querySnapshot.forEach((doc) => {
        posts.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { posts, error: null };
    } catch (error) {
      console.error('❌ Erreur récupération articles:', error);
      return { posts: [], error: error.message };
    }
  },

  getRecentPosts: async (limitCount = 3) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      const postsRef = collection(db, 'posts');
      const q = query(
        postsRef, 
        orderBy('createdAt', 'desc'),
        limit(limitCount)
      );
      
      const querySnapshot = await getDocs(q);
      const posts = [];
      querySnapshot.forEach((doc) => {
        posts.push({
          id: doc.id,
          ...doc.data()
        });
      });
      
      return { posts, error: null };
    } catch (error) {
      console.error('❌ Erreur récupération articles récents:', error);
      return { posts: [], error: error.message };
    }
  },

  getPostById: async (postId) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      const postRef = doc(db, 'posts', postId);
      const postSnap = await getDoc(postRef);
      
      if (postSnap.exists()) {
        return { post: { id: postSnap.id, ...postSnap.data() }, error: null };
      } else {
        return { post: null, error: 'Article non trouvé' };
      }
    } catch (error) {
      console.error('❌ Erreur récupération article:', error);
      return { post: null, error: error.message };
    }
  },

  createPost: async (postData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      // Valider les données
      const validation = DataValidators.validatePost(postData);
      if (!validation.isValid) {
        throw new Error(`Données invalides: ${validation.errors.join(', ')}`);
      }

      const postsRef = collection(db, 'posts');
      const newPost = {
        ...postData,
        authorId: auth.currentUser.uid,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };

      const docRef = await addDoc(postsRef, newPost);
      console.log('✅ Article créé:', docRef.id);
      return { postId: docRef.id, error: null };
    } catch (error) {
      console.error('❌ Erreur création article:', error);
      return { postId: null, error: error.message };
    }
  },

  updatePost: async (postId, postData) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      const postRef = doc(db, 'posts', postId);
      await updateDoc(postRef, {
        ...postData,
        updatedAt: Timestamp.now()
      });
      
      console.log('✅ Article mis à jour:', postId);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur mise à jour article:', error);
      return { error: error.message };
    }
  },

  deletePost: async (postId) => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isModerator) {
        throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
      }

      const postRef = doc(db, 'posts', postId);
      await deleteDoc(postRef);
      
      console.log('✅ Article supprimé:', postId);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur suppression article:', error);
      return { error: error.message };
    }
  }
};

// ==================== CONFIG API ====================

const configAPI = {
  getConfig: async (key) => {
    try {
      // Vérifier les permissions (admin seulement pour certains paramètres)
      const permissions = await usersAPI.checkPermissions();
      
      const configRef = doc(db, 'config', key);
      const configSnap = await getDoc(configRef);
      
      if (configSnap.exists()) {
        return { config: { id: configSnap.id, ...configSnap.data() }, error: null };
      } else {
        return { config: null, error: 'Configuration non trouvée' };
      }
    } catch (error) {
      console.error('❌ Erreur récupération configuration:', error);
      return { config: null, error: error.message };
    }
  },

  setConfig: async (key, value, description = '') => {
    try {
      if (!auth.currentUser) {
        throw new Error('Utilisateur non connecté');
      }

      // Vérifier les permissions (admin seulement)
      const permissions = await usersAPI.checkPermissions();
      if (!permissions.isAdmin) {
        throw new Error('Permissions insuffisantes. Rôle admin requis.');
      }

      const configRef = doc(db, 'config', key);
      await setDoc(configRef, {
        key: key,
        value: value,
        description: description,
        updatedBy: auth.currentUser.uid,
        updatedAt: Timestamp.now()
      });
      
      console.log('✅ Configuration mise à jour:', key);
      return { error: null };
    } catch (error) {
      console.error('❌ Erreur mise à jour configuration:', error);
      return { error: error.message };
    }
  }
};

// ==================== EXPORTS INDIVIDUELS GARANTIS ====================

// Export ABSOLU de deleteMember
export const deleteMember = async (memberId) => {
  try {
    if (!auth.currentUser) {
      throw new Error('Utilisateur non connecté');
    }

    // Vérifier les permissions
    const permissions = await usersAPI.checkPermissions();
    if (!permissions.isModerator) {
      throw new Error('Permissions insuffisantes. Rôle modérateur requis.');
    }

    const memberRef = doc(db, 'members', memberId);
    await deleteDoc(memberRef);
    
    console.log('✅ Membre supprimé:', memberId);
    return { error: null };
  } catch (error) {
    console.error('❌ Erreur suppression membre:', error);
    return { error: error.message };
  }
};

// Export ABSOLU de getAllMembers
export const getAllMembers = async () => {
  try {
    if (!auth.currentUser) {
      throw new Error('Utilisateur non connecté');
    }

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
};

// Export ABSOLU des autres fonctions
export const createMember = membersAPI.createMember;
export const updateMember = membersAPI.updateMember;
export const getMemberById = membersAPI.getMemberById;
export const searchMembers = membersAPI.searchMembers;

// ==================== EXPORTS DES APIS ====================

// Export UNIQUE de chaque API (UNE SEULE FOIS)
export { eventsAPI, mediaAPI, membersAPI, postsAPI, configAPI, usersAPI };

// ==================== EXPORT PAR DÉFAUT ====================

export default {
  // Auth
  registerUser,
  loginUser, 
  loginWithGoogle,
  logoutUser,
  resetPassword,
  getCurrentUser,
  
  // APIs principales
  eventsAPI,
  mediaAPI, 
  membersAPI,
  postsAPI,
  configAPI,
  usersAPI,
  
  // Fonctions membres individuelles
  deleteMember,
  getAllMembers,
  createMember,
  updateMember,
  getMemberById,
  searchMembers
};