import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
} from 'firebase/auth';

// Your Web App's Firebase Configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAbKY9ullXYdCZvBJRGG4gqfP7Ug7gZT0E",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "blood-donor-connector-b1b00.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "blood-donor-connector-b1b00",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "blood-donor-connector-b1b00.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "692248021829",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:692248021829:web:a3600025ee4b0d1d9e0c2c",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-RV5VBSPVDL"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: 'select_account'
});

export { 
  app, 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut 
};
