// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDkaF_0DhaOAewJhMJpvXB3kOATRZbKYc0",
  authDomain: "hackathon-a170f.firebaseapp.com",
  projectId: "hackathon-a170f",
  storageBucket: "hackathon-a170f.firebasestorage.app",
  messagingSenderId: "849332935159",
  appId: "1:849332935159:web:297e7ab6b2dba8856a36f2",
  measurementId: "G-XXK51K1RP1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);