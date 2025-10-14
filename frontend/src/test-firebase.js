import { auth, db } from './services/firebase.js';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { collection, getDocs } from 'firebase/firestore';

// Test simple
console.log('✅ Firebase configuré !');
console.log('Auth:', auth);
console.log('Firestore:', db);