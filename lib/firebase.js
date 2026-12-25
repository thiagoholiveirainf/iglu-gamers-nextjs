import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// O Next.js só troca NEXT_PUBLIC_* pelo valor quando o nome aparece por extenso.
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function getFirebaseApp() {
    return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

// Chame só no navegador (efeitos e eventos): a sessão fica guardada lá.
export function getFirebaseAuth() {
    return getAuth(getFirebaseApp());
}
