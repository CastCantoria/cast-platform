import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Configuration Firebase depuis .env.local
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID, // optionnel
};

// Vérification de la configuration
const validateConfig = (config) => {
  const required = [
    'apiKey',
    'authDomain',
    'projectId',
    'storageBucket',
    'messagingSenderId',
    'appId',
  ];

  const missing = required.filter((key) => !config[key]);

  if (missing.length > 0) {
    console.error('❌ Configuration Firebase manquante:', missing);
    throw new Error(`Variables Firebase manquantes: ${missing.join(', ')}`);
  }

  console.log('✅ Configuration Firebase validée');
  return true;
};

// Initialisation Firebase
let app;
let auth;
let db;
let storage;

try {
  console.log('🔄 Initialisation Firebase...');

  // Valider la configuration
  validateConfig(firebaseConfig);

  // Initialiser l'app
  app = initializeApp(firebaseConfig);
  console.log('✅ Firebase App initialisée');

  // Initialiser les services
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);

  console.log('✅ Services Firebase initialisés');

  // Configurer la persistance
  setPersistence(auth, browserLocalPersistence)
    .then(() => {
      console.log('✅ Persistance auth configurée (local)');
    })
    .catch((error) => {
      console.warn('⚠️ Erreur persistance auth:', error);
    });
} catch (error) {
  console.error('❌ Erreur initialisation Firebase:', error);
  throw error;
}

// Gestion des warnings en développement
if (import.meta.env.DEV) {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (typeof args[0] === 'string') {
      const message = args[0];

      const ignoredWarnings = [
        'Cross-Origin-Opener-Policy',
        'all-frames.js',
        'Third-party cookie will be blocked',
        'FirebaseAuth',
        'auth/popup',
      ];

      if (ignoredWarnings.some((warning) => message.includes(warning))) {
        return;
      }
    }
    originalWarn.apply(console, args);
  };
}

export { app, auth, db, storage };
export default app;