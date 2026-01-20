import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBEADOS_eb7k1ibES8oH55g5om04BzfMTI",
  authDomain: "daraz-1a6ee.firebaseapp.com",
  projectId: "daraz-1a6ee",
  storageBucket: "daraz-1a6ee.appspot.com",
  messagingSenderId: "666273603360",
  appId: "1:666273603360:web:1f19f8afec235e883b4145"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };