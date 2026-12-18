import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { initializeAuth, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBz_Xg1RtVvD_cetDlK4f_MxB411W8CHeg",
  authDomain: "fotocopybunda.firebaseapp.com",
  projectId: "fotocopybunda",
  storageBucket: "fotocopybunda.firebasestorage.app",
  messagingSenderId: "562899944510",
  appId: "1:562899944510:web:196e88a1e8c99cc95ebd6f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Services
// Login hanya hidup selama tab/sesi ini; tutup browser = harus login lagi
export const auth = initializeAuth(app, { persistence: browserSessionPersistence });
export const db = getFirestore(app);
export const storage = getStorage(app);