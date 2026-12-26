import { getApp, getApps, initializeApp } from "firebase/app";
import { inMemoryPersistence, initializeAuth } from "firebase/auth";

// O Next.js só troca NEXT_PUBLIC_* pelo valor quando o nome aparece por extenso.
const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Chame só no navegador. O Firebase confere a senha, mas não guarda a sessão:
// ela fica no cookie criado em lib/sessao.js.
export function getFirebaseAuth() {
    const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    return initializeAuth(app, { persistence: inMemoryPersistence });
}
