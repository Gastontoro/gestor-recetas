// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCvDjx6me-QLk-gY7TTIhXjIY5H_CjYlXc",
  authDomain: "gestor-recetas-6c17a.firebaseapp.com",
  projectId: "gestor-recetas-6c17a",
  storageBucket: "gestor-recetas-6c17a.firebasestorage.app",
  messagingSenderId: "479213098183",
  appId: "1:479213098183:web:4dd15ec3344cef2c05dae2",
  measurementId: "G-D26D0JGRNV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);