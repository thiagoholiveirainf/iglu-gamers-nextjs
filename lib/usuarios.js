import "server-only";
import { Timestamp } from "firebase-admin/firestore";
import { getAdminFirestore } from "./firebase-admin";

// Copia para o Firestore os dados da conta. A senha fica só no Firebase Authentication.
export async function salvarUsuario({ uid, displayName, email, metadata }) {
    await getAdminFirestore().collection("usuarios").doc(uid).set({
        nome: displayName ?? "",
        email,
        criadoEm: Timestamp.fromDate(new Date(metadata.creationTime)),
    });
}
