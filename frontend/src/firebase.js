import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDXkxVgCsG4X5a6QdyXeLt5tFDInKrfvB4",
  authDomain: "mobile-addiction-detector.firebaseapp.com",
  projectId: "mobile-addiction-detector",
  storageBucket: "mobile-addiction-detector.firebasestorage.app",
  messagingSenderId: "117075439940",
  appId: ":117075439940:web:c921bcc11e54bd0771a711"
};

const app = initializeApp(firebaseConfig);

// ✅ THIS LINE IS VERY IMPORTANT
export const db = getFirestore(app);