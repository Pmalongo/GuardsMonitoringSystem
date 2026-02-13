{/*
// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD7E2XbEuUt3N9t5xJ4GpoiLlyc-DbvWrw",
  authDomain: "guardsmonitoringsystem.firebaseapp.com",
  projectId: "guardsmonitoringsystem",
  storageBucket: "guardsmonitoringsystem.appspot.com",
  messagingSenderId: "1011992210024",
  appId: "1:1011992210024:web:cdaf199422001584f429dd",
  measurementId: "G-2X2NFDREKR"
};

// Initialize Firebase if not already initialized
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0]; // Use the existing app instance
}

// Initialize Firestore
const db = getFirestore(app);

// Initialize Firebase Auth with persistence, but only if it hasn't been initialized
let auth;
if (!getAuth(app)._isInitialized) {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} else {
  auth = getAuth(app); // Use the existing auth instance
}

export { app, db, auth };
*/}







// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD7E2XbEuUt3N9t5xJ4GpoiLlyc-DbvWrw",
  authDomain: "guardsmonitoringsystem.firebaseapp.com",
  projectId: "guardsmonitoringsystem",
  storageBucket: "guardsmonitoringsystem.appspot.com",
  messagingSenderId: "1011992210024",
  appId: "1:1011992210024:web:cdaf199422001584f429dd",
  measurementId: "G-2X2NFDREKR"
};

let auth;
let app;
// Initialize Firebase app
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp(); // Use the existing app instance
}

// Initialize Firestore
const db = getFirestore(app);

// Initialize Firebase Auth with persistence
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === 'auth/already-initialized') {
    auth = getAuth(app); // Firebase Auth is already initialized, use the existing instance
  } else {
    throw error; // Handle other potential errors
  }
}

export { app, db, auth };
