import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getAnalytics, isSupported } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js';

const firebaseConfig = {
  apiKey: 'AIzaSyATyAVO2y_BnNxeq_mvySRIznX61Jl2hsA',
  authDomain: 'parroquia-bc084.firebaseapp.com',
  projectId: 'parroquia-bc084',
  storageBucket: 'parroquia-bc084.firebasestorage.app',
  messagingSenderId: '737183560447',
  appId: '1:737183560447:web:e4bf97002a63b0a607d2ca',
  measurementId: 'G-LGCHBBKL2E'
};

export const app = initializeApp(firebaseConfig);

// Base de datos predeterminada (default) del proyecto parroquia-bc084
export const db = getFirestore(app);
export const auth = getAuth(app);

// Analytics es opcional: solo se activa donde el navegador lo soporta
export let analytics = null;
isSupported().then((ok) => {
  if (ok) analytics = getAnalytics(app);
}).catch(() => {});
