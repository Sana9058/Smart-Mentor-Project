// firebase-config.js
// Import the functions you need from Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.2.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAaN_0LOQ_f3rCjbEmu617sCZP_hf-1FTU",
  authDomain: "smart-mentor-project.firebaseapp.com",
  projectId: "smart-mentor-project",
  storageBucket: "smart-mentor-project.appspot.com",
  messagingSenderId: "779587625685",
  appId: "1:779587625685:web:b8ef15f7ebd73fcc14f85c"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
