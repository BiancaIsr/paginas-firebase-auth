// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD2yGzmzX0unQHCnHoK-hTAFFPTHqwbYsw",
  authDomain: "paginas-firebase-auth.firebaseapp.com",
  projectId: "paginas-firebase-auth",
  storageBucket: "paginas-firebase-auth.firebasestorage.app",
  messagingSenderId: "1084890475932",
  appId: "1:1084890475932:web:ab90cb9b3043e007032c59",
  measurementId: "G-TYE9F5ZL6Y"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Exporta a Autenticação e o Banco de Dados para usarmos nas nossas telas
export const auth = getAuth(app);
export const db = getFirestore(app);