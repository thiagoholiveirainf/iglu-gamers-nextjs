import {
    addDoc,
    collection,
    getDocs,
    getFirestore,
    limit,
    orderBy,
    query,
    serverTimestamp,
} from "firebase/firestore/lite";
import { getFirebaseApp } from "./firebase";

// O mesmo limite está em firestore.rules, que é quem de fato o garante.
export const MAX_COMENTARIO = 1000;

function colecao(noticiaId) {
    return collection(getFirestore(getFirebaseApp()), "noticias", noticiaId, "comentarios");
}

// Do mais recente para o mais antigo.
export async function buscarComentarios(noticiaId, quantidade) {
    // Pede um a mais só para saber se existem outros.
    const { docs } = await getDocs(
        query(colecao(noticiaId), orderBy("criadoEm", "desc"), limit(quantidade + 1))
    );

    return {
        temMais: docs.length > quantidade,
        comentarios: docs.slice(0, quantidade).map((doc) => {
            const { autorNome, texto, criadoEm } = doc.data();
            return { id: doc.id, autorNome, texto, criadoEm: criadoEm.toDate() };
        }),
    };
}

export async function publicarComentario(noticiaId, usuario, texto) {
    await addDoc(colecao(noticiaId), {
        autorId: usuario.id,
        autorNome: usuario.nome,
        texto,
        criadoEm: serverTimestamp(),
    });
}
