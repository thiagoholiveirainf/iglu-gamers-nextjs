"use client";

import FormAcesso, { validarEmail } from "../formAcesso";
import { useSessao } from "../sessao";

const CAMPOS = [
    { nome: "email", rotulo: "E-mail", type: "email", autoComplete: "email" },
    { nome: "senha", rotulo: "Senha", type: "password", autoComplete: "current-password" },
];

function validar({ email, senha }) {
    return {
        email: validarEmail(email),
        senha: senha ? undefined : "Informe sua senha.",
    };
}

export default function FormLogin() {
    const { entrar } = useSessao();

    return (
        <FormAcesso
            titulo="Entrar"
            campos={CAMPOS}
            validar={validar}
            onEnviar={entrar}
            textoBotao="Entrar"
            textoEnviando="Entrando..."
            alternativa={{ pergunta: "Ainda não tem conta?", href: "/cadastro/", rotulo: "Cadastre-se" }}
        />
    );
}
