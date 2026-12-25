"use client";

import Link from "next/link";
import FormAcesso, { validarEmail } from "../formAcesso";
import { useSessao } from "../sessao";

const MIN_SENHA = 8;

const CAMPOS = [
    { nome: "nome", rotulo: "Nome", type: "text", autoComplete: "name", maxLength: 40 },
    { nome: "email", rotulo: "E-mail", type: "email", autoComplete: "email" },
    { nome: "senha", rotulo: "Senha", type: "password", autoComplete: "new-password" },
    { nome: "confirmacao", rotulo: "Confirme a senha", type: "password", autoComplete: "new-password" },
];

function validar({ nome, email, senha, confirmacao }) {
    return {
        nome: nome.trim() ? undefined : "Informe seu nome.",
        email: validarEmail(email),
        senha: senha.length >= MIN_SENHA
            ? undefined
            : `A senha precisa ter pelo menos ${MIN_SENHA} caracteres.`,
        confirmacao: confirmacao === senha ? undefined : "As senhas não são iguais.",
    };
}

export default function FormCadastro() {
    const { cadastrar } = useSessao();

    return (
        <FormAcesso
            titulo="Criar conta"
            campos={CAMPOS}
            validar={validar}
            onEnviar={({ nome, email, senha }) => cadastrar({ nome: nome.trim(), email, senha })}
            textoBotao="Criar conta"
            textoEnviando="Criando conta..."
        >
            Já tem conta? <Link href="/entrar/">Entre</Link>
        </FormAcesso>
    );
}
