import { initializeApp } from "firebase/app";
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage'; 
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {

  apiKey: "AIzaSyApUiBBnl7_KVF7nzSLvP_ff7SgN03p9hc",

  authDomain: "project-app-b5bd8.firebaseapp.com",

  projectId: "project-app-b5bd8",

  storageBucket: "project-app-b5bd8.firebasestorage.app",

  messagingSenderId: "570379312558",

  appId: "1:570379312558:web:3180a6c4ce1bb01bf37c3f"

};

export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const storage = getStorage(app); 

export const db = getFirestore(app);
