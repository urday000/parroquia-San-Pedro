import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getFirestore} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
import {getAuth} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
export const app=initializeApp({apiKey:'AIzaSyA-n0MVSWq789MAa5zPCLRt7_MonuLumNA',authDomain:'yapacastilla-937d2.firebaseapp.com',projectId:'yapacastilla-937d2',storageBucket:'yapacastilla-937d2.firebasestorage.app',messagingSenderId:'44496854811',appId:'1:44496854811:web:f14f3c061859fc028d3dbe'});
export const db=getFirestore(app,'parroquiasanpedro');
export const auth=getAuth(app);
