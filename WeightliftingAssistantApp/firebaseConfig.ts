// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase Config (from Firebase Console)
const firebaseConfig = {
    apiKey: "AIzaSyAz0itqJ8GkIq7r4mT5dySJGZfbMN8yeYs",
    authDomain: "weightliftingassistantapp.firebaseapp.com",
    projectId: "weightliftingassistantapp",
    storageBucket: "weightliftingassistantapp.firebasestorage.app",
    messagingSenderId: "1053355722380",
    appId: "1:1053355722380:web:8765da92c65300eb199da9",
    measurementId: "G-N2KMK4BZ43"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
