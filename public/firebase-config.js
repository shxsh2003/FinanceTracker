// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBRjH54Siiv9cKBANiQjlcUcdm-5bwYadA",
  authDomain: "financetracker-b5e0d.firebaseapp.com",
  databaseURL: "https://financetracker-b5e0d-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "financetracker-b5e0d",
  storageBucket: "financetracker-b5e0d.firebasestorage.app",
  messagingSenderId: "257021459653",
  appId: "1:257021459653:web:ae399bc3a4dae4fabe44ac",
  measurementId: "G-42GL3ZLVXH"
};

// Initialize Firebase
let app;
let auth;
let db;
let rtdb;
let analytics;

try {
  // Initialize Firebase
  app = initializeApp(firebaseConfig);
  
  // Initialize services
  auth = getAuth(app);
  db = getFirestore(app);
  rtdb = getDatabase(app);
  analytics = getAnalytics(app);

  // Test authentication state
  auth.onAuthStateChanged((user) => {
    console.log("Auth state changed:", user ? "User logged in" : "No user");
  });

  console.log("Firebase services initialized successfully");
} catch (error) {
  console.error("Firebase initialization error:", error);
  alert("Error initializing Firebase. Please check your internet connection and try again.");
}

export { auth, db, rtdb };

