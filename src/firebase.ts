import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export const isFirebaseConfigured = Boolean(import.meta.env.VITE_FIREBASE_PROJECT_ID);

const app = initializeApp({
  apiKey:      import.meta.env.VITE_FIREBASE_API_KEY      || 'placeholder',
  authDomain:  import.meta.env.VITE_FIREBASE_AUTH_DOMAIN  || 'placeholder',
  projectId:   import.meta.env.VITE_FIREBASE_PROJECT_ID   || 'placeholder',
  appId:       import.meta.env.VITE_FIREBASE_APP_ID       || 'placeholder',
});

export const db   = getFirestore(app);
export const auth = getAuth(app);
