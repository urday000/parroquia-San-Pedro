import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import { getAnalytics, isSupported } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAFgNjK2x9a1E4Z0JFuforqmX1hulPovYo',
  authDomain: 'registro-personas-1efc5.firebaseapp.com',
  projectId: 'registro-personas-1efc5',
  storageBucket: 'registro-personas-1efc5.firebasestorage.app',
  messagingSenderId: '2550255826',
  appId: '1:2550255826:web:f914eaa700e58578855d0b',
  measurementId: 'G-6806G1J7S9'
};

export const app = initializeApp(firebaseConfig);

// Base de datos de la parroquia dentro del proyecto
export const db = getFirestore(app, 'parroquiasanpedro');
export const auth = getAuth(app);

// Analytics es opcional: solo se activa donde el navegador lo soporta
export let analytics = null;
isSupported().then((ok) => {
  if (ok) analytics = getAnalytics(app);
}).catch(() => {});
