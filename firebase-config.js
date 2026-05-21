import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyArAa3oiDkfDfLZo_qTxEDdLR3cIj96R1E",
  authDomain: "kiosk-makanan.firebaseapp.com",
  projectId: "kiosk-makanan",
  storageBucket: "kiosk-makanan.firebasestorage.app",
  messagingSenderId: "449589060342",
  appId: "1:449589060342:web:7c05a3069b4fd315f302d7",
  measurementId: "G-87630B3657"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app); 