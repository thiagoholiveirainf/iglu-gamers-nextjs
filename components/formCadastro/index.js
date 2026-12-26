"use client";

import FormAcesso from "../formAcesso";
import { useSessao } from "../sessao";
import { MAX_NOME, validarCadastro } from "../../lib/validacao";

const CAMPOS = [
    { nome: "nome", rotulo: "Nome", type: "text", autoComplete: "name", maxLength: MAX_NOME },
    { nome: "email", rotulo: "E-mail", type: "email", autoComplete: "email" },
    { nome: "senha", rotulo: "Senha", type: "password", autoComplete: "new-password" },
    { nome: "confirmacao", rotulo: "Confirme a senha", type: "password", autoComplete: "new-password" },
];

export default function FormCadastro() {
    const { cadastrar } = useSessao();

    return (
        <FormAcesso
            titulo="Criar conta"
            campos={CAMPOS}
            validar={validarCadastro}
            onEnviar={cadastrar}
            textoBotao="Criar conta"
            textoEnviando="Criando conta..."
            alternativa={{ pergunta: "Já tem conta?", href: "/entrar/", rotulo: "Entre" }}
        />
    );
}
