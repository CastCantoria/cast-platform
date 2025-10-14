// Script pour déployer les règles Firebase
// Usage: node firebase-rules-deploy.js

const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// Règles Firestore
const firestoreRules = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isAdmin() {
      return isAuthenticated() 
        && exists(/databases/$(database)/documents/users/$(request.auth.uid))
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    function isModerator() {
      return isAuthenticated() 
        && exists(/databases/$(database)/documents/users/$(request.auth.uid))
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['admin', 'moderator'];
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    
    function isSelfOrAdmin(userId) {
      return isOwner(userId) || isAdmin();
    }

    match /users/{userId} {
      allow read: if isSelfOrAdmin(userId);
      allow create: if isAuthenticated() && isOwner(userId);
      allow update: if isSelfOrAdmin(userId);
      allow delete: if isAdmin();
    }

    match /members/{memberId} {
      allow read: if isAuthenticated();
      allow create, update, delete: if isModerator();
    }

    match /events/{eventId} {
      allow read: if isAuthenticated();
      allow create, update, delete: if isModerator();
    }

    match /posts/{postId} {
      allow read: if isAuthenticated();
      allow create, update, delete: if isModerator();
    }

    match /media/{mediaId} {
      allow read: if isAuthenticated();
      allow create: if isAuthenticated();
      allow update, delete: if isModerator() || isOwner(resource.data.ownerId);
    }

    match /config/{docId} {
      allow read, write: if isAdmin();
    }
  }
}`;

// Sauvegarder les règles dans un fichier temporaire
const rulesPath = path.join(__dirname, 'firestore.rules');
fs.writeFileSync(rulesPath, firestoreRules);

console.log('🚀 Déploiement des règles Firebase...');

// Déployer les règles Firestore
exec('firebase deploy --only firestore:rules', (error, stdout, stderr) => {
  if (error) {
    console.error('❌ Erreur déploiement règles:', error);
    return;
  }
  
  console.log('✅ Règles Firestore déployées avec succès!');
  console.log(stdout);
  
  // Nettoyer le fichier temporaire
  fs.unlinkSync(rulesPath);
});