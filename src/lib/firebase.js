import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase configuration
// Bạn sẽ thay thế bằng config thực tế từ Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCKxgWVkFnluDO4iQC3ACldXdZN4B0fruQ",
  authDomain: "car-selling-web.firebaseapp.com",
  projectId: "car-selling-web",
  storageBucket: "car-selling-web.firebasestorage.app",
  messagingSenderId: "650981979065",
  appId: "1:650981979065:web:2eb2bde8a7afdf7db3fc68",
  measurementId: "G-EE0DWQFQZZ"
};

// Kiểm tra xem config có hợp lệ không
const isFirebaseConfigured = firebaseConfig.apiKey !== "your-api-key";

let app, db, auth;

if (isFirebaseConfigured) {
  try {
    // Initialize Firebase
    app = initializeApp(firebaseConfig);
    
    // Initialize Firestore
    db = getFirestore(app);
    
    // Initialize Auth
    auth = getAuth(app);
  } catch (error) {
    console.error('Firebase initialization error:', error);
    // Fallback to null values
    app = null;
    db = null;
    auth = null;
  }
} else {
  console.warn('Firebase not configured. Using fallback mode.');
  app = null;
  db = null;
  auth = null;
}

export { db, auth };
export default app; 