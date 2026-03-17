// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBoVYA2n-PoK7ujemSZW5GlDiFVkrLoW7s",
  authDomain: "meutreino-87c42.firebaseapp.com",
  projectId: "meutreino-87c42",
  storageBucket: "meutreino-87c42.firebasestorage.app",
  messagingSenderId: "751950702889",
  appId: "1:751950702889:web:a06bce458d42e5bf186f38",
  measurementId: "G-H83XS21NJL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);