import "server-only";
import { cookies } from "next/headers";
import { getAdminAuth } from "./firebase-admin";
import { salvarUsuario } from "./usuarios";

const COOKIE = "sessao";
const DURACAO = 5 * 24 * 60 * 60; // 5 dias, em segundos
const LOGIN_RECENTE = 5 * 60;

// Erros que só querem dizer "não está logado". Qualquer outro é falha de verdade.
const SESSAO_INVALIDA = new Set([
    "auth/argument-error",
    "auth/invalid-session-cookie",
    "auth/session-cookie-expired",
    "auth/session-cookie-revoked",
    "auth/user-disabled",
    "auth/user-not-found",
]);

// Troca o token que o Firebase entrega no login por um cookie que o JavaScript não consegue ler.
export async function criarSessao(idToken) {
    const auth = getAdminAuth();
    const { uid, auth_time: entrouEm } = await auth.verifyIdToken(idToken);

    // Um token antigo que tenha vazado não serve para abrir uma sessão nova.
    if (Date.now() / 1000 - entrouEm > LOGIN_RECENTE) {
        throw new Error("O login não é recente.");
    }

    // Todo cadastro termina em login, então as contas novas também passam por aqui.
    await salvarUsuario(await auth.getUser(uid));

    const valor = await auth.createSessionCookie(idToken, { expiresIn: DURACAO * 1000 });

    (await cookies()).set(COOKIE, valor, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: DURACAO,
        path: "/",
    });
}

export async function apagarSessao() {
    (await cookies()).delete(COOKIE);
}

// Quem está logado, segundo o cookie: { id, nome, email } ou null.
export async function getUsuario() {
    const cookie = (await cookies()).get(COOKIE)?.value;

    if (!cookie) {
        return null;
    }

    try {
        // O true também recusa contas desativadas ou apagadas depois do login.
        const { uid, name, email } = await getAdminAuth().verifySessionCookie(cookie, true);
        return { id: uid, nome: name || "Leitor", email };
    } catch (erro) {
        if (SESSAO_INVALIDA.has(erro.code)) {
            return null;
        }

        throw erro;
    }
}

// O mesmo que getUsuario, com a data de criação da conta.
export async function getContaLogada() {
    const usuario = await getUsuario();

    if (!usuario) {
        return null;
    }

    const { metadata } = await getAdminAuth().getUser(usuario.id);
    const criadoEm = new Date(metadata.creationTime).toLocaleDateString("pt-BR", {
        dateStyle: "long",
        timeZone: "America/Sao_Paulo",
    });

    return { ...usuario, criadoEm };
}
