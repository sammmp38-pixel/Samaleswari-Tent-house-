import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDvyLslNvsPPMOQXovKDXwK1NYO_SGvT08",
  authDomain: "dauntless-serenity-1s6r9.firebaseapp.com",
  projectId: "dauntless-serenity-1s6r9",
  storageBucket: "dauntless-serenity-1s6r9.firebasestorage.app",
  messagingSenderId: "79227201115",
  appId: "1:79227201115:web:41e3cd1d547fabd2b5c17e",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, "ai-studio-5af0cec5-8083-4d45-bb2b-eaa074a8e10c");
