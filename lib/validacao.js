// Regras usadas nos dois lados: no navegador, para avisar rápido, e no servidor, que é quem decide.
// Cada função recebe os valores e devolve só os campos com problema: { campo: mensagem }.

export const MIN_SENHA = 8;
export const MAX_NOME = 40;
export const MAX_EMAIL = 254;
export const MAX_COMENTARIO = 1000;
export const MIN_MENSAGEM = 10;
export const MAX_MENSAGEM = 5000;

export const ASSUNTOS = [
    "Sugestão de pauta",
    "Parceria e publicidade",
    "Correção em matéria",
    "Dúvida",
    "Outro",
];

// No servidor os valores podem vir de qualquer lugar: o que não for texto vira texto vazio.
export function paraTexto(valor) {
    return typeof valor === "string" ? valor : "";
}

function soComErro(erros) {
    return Object.fromEntries(Object.entries(erros).filter(([, mensagem]) => mensagem));
}

function validarNome(nome) {
    if (!nome.trim()) {
        return "Informe seu nome.";
    }

    return nome.trim().length > MAX_NOME ? `Use no máximo ${MAX_NOME} caracteres.` : undefined;
}

function validarEmail(email) {
    if (!email.trim()) {
        return "Informe seu e-mail.";
    }

    const valido = email.trim().length <= MAX_EMAIL && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    return valido ? undefined : "Informe um e-mail válido.";
}

export function validarLogin({ email, senha }) {
    return soComErro({
        email: validarEmail(email),
        senha: senha ? undefined : "Informe sua senha.",
    });
}

export function validarCadastro({ nome, email, senha, confirmacao }) {
    return soComErro({
        nome: validarNome(nome),
        email: validarEmail(email),
        senha: senha.length >= MIN_SENHA
            ? undefined
            : `A senha precisa ter pelo menos ${MIN_SENHA} caracteres.`,
        confirmacao: confirmacao === senha ? undefined : "As senhas não são iguais.",
    });
}

export function validarContato({ nome, email, assunto, mensagem }) {
    const tamanho = mensagem.trim().length;
    let erroMensagem;

    if (tamanho < MIN_MENSAGEM) {
        erroMensagem = `A mensagem precisa ter pelo menos ${MIN_MENSAGEM} caracteres.`;
    } else if (tamanho > MAX_MENSAGEM) {
        erroMensagem = `A mensagem pode ter no máximo ${MAX_MENSAGEM} caracteres.`;
    }

    return soComErro({
        nome: validarNome(nome),
        email: validarEmail(email),
        assunto: ASSUNTOS.includes(assunto) ? undefined : "Escolha um assunto.",
        mensagem: erroMensagem,
    });
}

export function validarComentario({ texto }) {
    let erro;

    if (!texto.trim()) {
        erro = "Escreva seu comentário.";
    } else if (texto.trim().length > MAX_COMENTARIO) {
        erro = `Use no máximo ${MAX_COMENTARIO} caracteres.`;
    }

    return soComErro({ texto: erro });
}
