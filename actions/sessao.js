"use server";

import { getAdminAuth } from "../lib/firebase-admin";
import { apagarSessao, criarSessao } from "../lib/sessao";
import { paraTexto, validarCadastro } from "../lib/validacao";

// Códigos do Firebase Admin que correspondem a um campo do formulário.
const ERROS_DO_CADASTRO = {
    "auth/email-already-exists": { email: "Já existe uma conta com este e-mail." },
    "auth/invalid-email": { email: "Informe um e-mail válido." },
    "auth/invalid-password": { senha: "Escolha uma senha mais forte." },
    "auth/password-does-not-meet-requirements": { senha: "Escolha uma senha mais forte." },
};

// Devolve { erros: { campo: mensagem } }, vazio quando a conta foi criada.
export async function criarConta(valores) {
    const nome = paraTexto(valores?.nome).trim();
    const email = paraTexto(valores?.email).trim();
    const senha = paraTexto(valores?.senha);
    const confirmacao = paraTexto(valores?.confirmacao);

    const erros = validarCadastro({ nome, email, senha, confirmacao });

    if (Object.keys(erros).length > 0) {
        return { erros };
    }

    try {
        await getAdminAuth().createUser({ email, password: senha, displayName: nome });
        return { erros: {} };
    } catch (erro) {
        if (ERROS_DO_CADASTRO[erro.code]) {
            return { erros: ERROS_DO_CADASTRO[erro.code] };
        }

        throw erro;
    }
}

export async function abrirSessao(idToken) {
    await criarSessao(paraTexto(idToken));
}

export async function encerrarSessao() {
    await apagarSessao();
}
