// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAuYJbdcXcgrMrDjYK0oqB3i_hNCnGnh2U",
  authDomain: "module-10-next-js-14-right-one.firebaseapp.com",
  projectId: "module-10-next-js-14-right-one",
  storageBucket: "module-10-next-js-14-right-one.firebasestorage.app",
  messagingSenderId: "611807869123",
  appId: "1:611807869123:web:682b8e742224dacd318a76"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);