import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    increment,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDL5aiZzMyVzraLqWSviGgahmQECKeXPMQ",
    authDomain: "yonku-3f48e.firebaseapp.com",
    projectId: "yonku-3f48e",
    storageBucket: "yonku-3f48e.firebasestorage.app",
    messagingSenderId: "194320363828",
    appId: "1:194320363828:web:c723715f3462645cdf3561"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {
    db,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    increment,
    onSnapshot
};