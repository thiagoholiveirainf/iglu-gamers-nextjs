import "server-only";
import { Timestamp } from "firebase-admin/firestore";
import { getAdminFirestore } from "./firebase-admin";

const MAX_POR_BUSCA = 200;

function colecao(noticiaId) {
    return getAdminFirestore().collection("noticias").doc(noticiaId).collection("comentarios");
}

function paraComentario(id, { autorNome, texto, criadoEm }) {
    return { id, autorNome, texto, criadoEm: criadoEm.toDate().toISOString() };
}

// Do mais recente para o mais antigo.
export async function buscarComentarios(noticiaId, quantidade) {
    const limite = Math.min(Math.max(quantidade, 1), MAX_POR_BUSCA);

    // Pede um a mais só para saber se existem outros.
    const { docs } = await colecao(noticiaId).orderBy("criadoEm", "desc").limit(limite + 1).get();

    return {
        temMais: docs.length > limite && limite < MAX_POR_BUSCA,
        comentarios: docs.slice(0, limite).map((doc) => paraComentario(doc.id, doc.data())),
    };
}

export async function salvarComentario(noticiaId, usuario, texto) {
    const dados = {
        autorId: usuario.id,
        autorNome: usuario.nome,
        texto,
        criadoEm: Timestamp.now(),
    };
    const { id } = await colecao(noticiaId).add(dados);

    return paraComentario(id, dados);
}
