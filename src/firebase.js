import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyDm59a703Nd4ledNgrOfM53DFE_KquAGbg",
    authDomain: "web-engineering-1.firebaseapp.com",
    projectId: "web-engineering-1",
    storageBucket: "web-engineering-1.firebasestorage.app",
    messagingSenderId: "629705774752",
    appId: "1:629705774752:web:066d94ee4039435ae69bc5",
    measurementId: "G-3N9L97GJF4"
};

// Nyalain mesin
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();