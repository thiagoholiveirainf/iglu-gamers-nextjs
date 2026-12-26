"use client";

import FormAcesso from "../formAcesso";
import { useSessao } from "../sessao";
import { validarLogin } from "../../lib/validacao";

const CAMPOS = [
    { nome: "email", rotulo: "E-mail", type: "email", autoComplete: "email" },
    { nome: "senha", rotulo: "Senha", type: "password", autoComplete: "current-password" },
];

export default function FormLogin() {
    const { entrar } = useSessao();

    return (
        <FormAcesso
            titulo="Entrar"
            campos={CAMPOS}
            validar={validarLogin}
            onEnviar={entrar}
            textoBotao="Entrar"
            textoEnviando="Entrando..."
            alternativa={{ pergunta: "Ainda não tem conta?", href: "/cadastro/", rotulo: "Cadastre-se" }}
        />
    );
}
