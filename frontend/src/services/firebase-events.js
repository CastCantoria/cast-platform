// frontend/src/services/firebase-events.js
import { db } from './firebase.js';
import { collection, getDocs, addDoc, orderBy, query, where } from 'firebase/firestore';

// Récupérer les événements à venir
export const getUpcomingEvents = async () => {
  try {
    const eventsRef = collection(db, 'events');
    const q = query(
      eventsRef, 
      where('date', '>=', new Date()),
      orderBy('date', 'asc')
    );
    
    const snapshot = await getDocs(q);
    const events = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return events;
  } catch (error) {
    console.error('Error fetching events from Firebase:', error);
    return [];
  }
};

// Créer un événement
export const createEvent = async (eventData) => {
  try {
    const eventsRef = collection(db, 'events');
    const docRef = await addDoc(eventsRef, {
      ...eventData,
      createdAt: new Date()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating event:', error);
    throw error;
  }
};