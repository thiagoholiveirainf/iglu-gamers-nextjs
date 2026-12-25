"use client";

import { Suspense, useId, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useSessao } from "../sessao";
import * as styles from "../formContato/index.module.css";
import * as acessoStyles from "./index.module.css";

const FALHA_GENERICA = "Não foi possível concluir. Tente novamente em instantes.";

// Códigos do Firebase Auth. Com "campo", a mensagem aparece junto do campo.
const ERROS_DO_FIREBASE = {
    "auth/email-already-in-use": { campo: "email", mensagem: "Já existe uma conta com este e-mail." },
    "auth/invalid-email": { campo: "email", mensagem: "Informe um e-mail válido." },
    "auth/weak-password": { campo: "senha", mensagem: "Escolha uma senha mais forte." },
    "auth/password-does-not-meet-requirements": { campo: "senha", mensagem: "Escolha uma senha mais forte." },
    "auth/invalid-credential": { mensagem: "E-mail ou senha incorretos." },
    "auth/user-not-found": { mensagem: "E-mail ou senha incorretos." },
    "auth/wrong-password": { mensagem: "E-mail ou senha incorretos." },
    "auth/user-disabled": { mensagem: "Esta conta foi desativada." },
    "auth/too-many-requests": { mensagem: "Muitas tentativas seguidas. Aguarde alguns minutos e tente novamente." },
    "auth/network-request-failed": { mensagem: "Sem conexão. Verifique sua internet e tente novamente." },
};

export function validarEmail(email) {
    if (!email.trim()) {
        return "Informe seu e-mail.";
    }

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? undefined : "Informe um e-mail válido.";
}

// Página de onde a pessoa veio, em ?voltar=. Só aceita endereços do próprio site.
function getDestino() {
    const voltar = new URLSearchParams(window.location.search).get("voltar") ?? "/";
    const { origin } = window.location;

    if (!URL.canParse(voltar, origin)) {
        return "/";
    }

    const url = new URL(voltar, origin);
    return url.origin === origin ? url.pathname + url.hash : "/";
}

// Leva o ?voltar= junto ao trocar entre login e cadastro.
function LinkComVoltar({ href, children }) {
    const voltar = useSearchParams().get("voltar");

    return (
        <Link href={voltar ? `${href}?voltar=${encodeURIComponent(voltar)}` : href}>
            {children}
        </Link>
    );
}

// campos: [{ nome, rotulo, ...atributos do input }]
// validar: recebe os valores e devolve { campo: mensagem ou undefined }
// alternativa: { pergunta, href, rotulo } do link para o outro formulário
export default function FormAcesso({ titulo, campos, validar, onEnviar, textoBotao, textoEnviando, alternativa }) {
    const valoresIniciais = Object.fromEntries(campos.map(({ nome }) => [nome, ""]));

    const { usuario, sair } = useSessao();
    const router = useRouter();
    const idBase = useId();
    const [valores, setValores] = useState(valoresIniciais);
    const [erros, setErros] = useState({});
    const [falha, setFalha] = useState("");
    const [enviando, setEnviando] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setValores((atual) => ({ ...atual, [name]: value }));
        setErros((atual) => ({ ...atual, [name]: undefined }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const novosErros = validar(valores);
        setErros(novosErros);
        setFalha("");

        if (Object.values(novosErros).some(Boolean)) {
            return;
        }

        setEnviando(true);

        try {
            await onEnviar({ ...valores, email: valores.email.trim() });
            // O Next.js preserva o estado da página ao navegar: não deixa a senha guardada.
            setValores(valoresIniciais);
            router.push(getDestino());
        } catch (erro) {
            const { campo, mensagem } = ERROS_DO_FIREBASE[erro.code] ?? { mensagem: FALHA_GENERICA };

            if (mensagem === FALHA_GENERICA) {
                console.error(erro);
            }

            if (campo) {
                setErros({ [campo]: mensagem });
            } else {
                setFalha(mensagem);
            }
        } finally {
            setEnviando(false);
        }
    }

    return (
        <section className={styles.container}>
            <h1>{titulo}</h1>
            <div className={styles.divisoria}></div>

            {usuario && !enviando ? (
                <div className={`${styles.sucesso} ${acessoStyles.caixa}`} role="status">
                    <h2>Olá, {usuario.nome}!</h2>
                    <p>Você entrou com {usuario.email}.</p>
                    <button type="button" className={styles.botao} onClick={sair}>
                        Sair
                    </button>
                </div>
            ) : (
                // method="POST" impede que a senha vá para a URL se o envio ocorrer antes do JavaScript carregar.
                <form
                    className={`${styles.form} ${acessoStyles.caixa}`}
                    onSubmit={handleSubmit}
                    method="POST"
                    noValidate
                >
                    {falha && (
                        <p className={styles.falha} role="alert">
                            {falha}
                        </p>
                    )}

                    {campos.map(({ nome, rotulo, ...atributos }) => {
                        const id = `${idBase}-${nome}`;
                        const erro = erros[nome];

                        return (
                            <div key={nome} className={styles.campo}>
                                <label htmlFor={id}>{rotulo}</label>
                                <input
                                    {...atributos}
                                    id={id}
                                    name={nome}
                                    value={valores[nome]}
                                    onChange={handleChange}
                                    aria-invalid={Boolean(erro)}
                                    aria-describedby={erro ? `${id}-erro` : undefined}
                                    className={erro ? styles.campoInvalido : undefined}
                                />
                                {erro && (
                                    <span id={`${id}-erro`} className={styles.erro}>
                                        {erro}
                                    </span>
                                )}
                            </div>
                        );
                    })}

                    <button type="submit" className={styles.botao} disabled={enviando}>
                        {enviando ? textoEnviando : textoBotao}
                    </button>

                    <p className={acessoStyles.alternativa}>
                        {alternativa.pergunta}{" "}
                        <Suspense fallback={<Link href={alternativa.href}>{alternativa.rotulo}</Link>}>
                            <LinkComVoltar href={alternativa.href}>{alternativa.rotulo}</LinkComVoltar>
                        </Suspense>
                    </p>
                </form>
            )}
        </section>
    );
}
