// Import the Firebase SDK
import { initializeApp, getApps } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"
import { getStorage } from "firebase/storage"
import { getAnalytics } from "firebase/analytics"

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZsvlN7MXqNVIMc4iMsi-rAH8xUw5sKUI",
  authDomain: "pomodoroom-16277.firebaseapp.com",
  projectId: "pomodoroom-16277",
  storageBucket: "pomodoroom-16277.firebasestorage.app",
  messagingSenderId: "357344878173",
  appId: "1:357344878173:web:433af819e1b3fe240f37b4",
  measurementId: "G-6Z7Y37LSX8",
}

// Initialize Firebase
let firebaseApp

if (!getApps().length) {
  firebaseApp = initializeApp(firebaseConfig)
} else {
  firebaseApp = getApps()[0] // If already initialized, use that one
}

// Initialize Firebase services
const db = getFirestore(firebaseApp)
const auth = getAuth(firebaseApp)
const storage = getStorage(firebaseApp)

// Initialize Analytics only on client side
let analytics
if (typeof window !== "undefined") {
  analytics = getAnalytics(firebaseApp)
}

export { db, auth, storage, analytics }

