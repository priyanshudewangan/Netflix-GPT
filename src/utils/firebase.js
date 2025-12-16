// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCmEgKE5TSLeh_4_aYIG3q9H-OHR6tydag",
  authDomain: "netflix-gpt-b9725.firebaseapp.com",
  projectId: "netflix-gpt-b9725",
  storageBucket: "netflix-gpt-b9725.firebasestorage.app",
  messagingSenderId: "245276654980",
  appId: "1:245276654980:web:e72fcd4a9c962a2b2871d1",
  measurementId: "G-72JFQM7MS5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);