
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyDaMZFEkBbFNCC4bivtJz43YySKPeugl9k",
    authDomain: "templateflow-9m5ju.firebaseapp.com",
    projectId: "templateflow-9m5ju",
    storageBucket: "templateflow-9m5ju.firebasestorage.app",
    messagingSenderId: "688073352116",
    appId: "1:688073352116:web:3d09b45ac6ef08518b88e1"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);


export { app, db, storage };
