import "server-only";
import { cacheLife } from "next/cache";
import { Timestamp } from "firebase-admin/firestore";
import { getAdminFirestore } from "./firebase-admin";
import { getNoticias } from "./noticias";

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

// ISR: a página que usa esta função é gerada no build e refeita em segundo plano,
// no máximo uma vez por minuto. Se o Firestore falhar, a versão anterior continua no ar.
export async function getMaisComentadas(limite) {
    "use cache";
    cacheLife({ revalidate: 60 });

    const noticias = await Promise.all(
        getNoticias().map(async ({ id, frontmatter }) => {
            const contagem = await colecao(id).count().get();

            return { id, titulo: frontmatter.title, total: contagem.data().count };
        })
    );

    return noticias
        .filter(({ total }) => total > 0)
        .sort((a, b) => b.total - a.total)
        .slice(0, limite);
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
