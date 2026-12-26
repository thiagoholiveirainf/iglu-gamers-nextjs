"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { enviarContato } from "../../actions/contato";
import { ASSUNTOS, MAX_EMAIL, MAX_MENSAGEM, MAX_NOME, validarContato } from "../../lib/validacao";
import * as styles from "./index.module.css";
import iconContato from "../../public/images/icon-contato.svg";

const VALORES_INICIAIS = {
    nome: "",
    email: "",
    assunto: "",
    mensagem: "",
};

export default function FormContato() {
    const [valores, setValores] = useState(VALORES_INICIAIS);
    const [erros, setErros] = useState({});
    const [status, setStatus] = useState("idle");
    const [enviando, iniciarEnvio] = useTransition();

    function handleChange(event) {
        const {name, value} = event.target;
        setValores((atual) => ({...atual, [name]: value}));

        if (erros[name]) {
            setErros((atual) => ({...atual, [name]: undefined}));
        }
    }

    function handleSubmit(event) {
        event.preventDefault();

        const novosErros = validarContato(valores);
        setErros(novosErros);

        if (Object.keys(novosErros).length > 0) {
            return;
        }

        const formData = new FormData(event.currentTarget);
        setStatus("idle");

        iniciarEnvio(async () => {
            try {
                // O servidor valida tudo de novo antes de salvar.
                const { erros: errosDoServidor } = await enviarContato(formData);

                if (Object.keys(errosDoServidor).length > 0) {
                    setErros(errosDoServidor);
                    return;
                }

                setStatus("sucesso");
                setValores(VALORES_INICIAIS);
            } catch (erro) {
                console.error(erro);
                setStatus("falha");
            }
        });
    }

    function propsDoCampo(nome) {
        return {
            id: nome,
            name: nome,
            value: valores[nome],
            onChange: handleChange,
            "aria-invalid": Boolean(erros[nome]),
            "aria-describedby": erros[nome] ? `${nome}-erro` : undefined,
            className: erros[nome] ? styles.campoInvalido : undefined,
        };
    }

    function mensagemDeErro(nome) {
        return erros[nome] ? (
            <span id={`${nome}-erro`} className={styles.erro}>
                {erros[nome]}
            </span>
        ) : null;
    }

    return (
        <section className={styles.container}>
            <h1>Fale com a gente</h1>
            <div className={styles.divisoria}></div>

            <div className={styles.conteudo}>
                <div className={styles.info}>
                    <p>
                        Tem uma <strong>sugestão de pauta</strong>, encontrou algum{" "}
                        <strong>erro em uma matéria</strong> ou quer fechar uma{" "}
                        <strong>parceria</strong>? Mande sua mensagem.
                    </p>
                    <p>
                        A equipe da <span className={styles.destaque}>IGLU GAMERS</span>{" "}
                        responde em até <strong>2 dias úteis</strong>.
                    </p>
                </div>

                {status === "sucesso" ? (
                    <div className={styles.sucesso} role="status">
                        <h2>Mensagem enviada!</h2>
                        <p>Obrigado pelo contato. Logo, logo um pinguim responde você.</p>
                        <button
                            type="button"
                            className={styles.botao}
                            onClick={() => setStatus("idle")}
                        >
                            Enviar outra mensagem
                        </button>
                    </div>
                ) : (
                    <form
                        className={styles.form}
                        action={enviarContato}
                        onSubmit={handleSubmit}
                        noValidate
                    >
                        <p className={styles.isca} aria-hidden="true">
                            <label>
                                Não preencha este campo:{" "}
                                <input
                                    name="bot-field"
                                    tabIndex={-1}
                                    autoComplete="off"
                                />
                            </label>
                        </p>

                        {status === "falha" && (
                            <p className={styles.falha} role="alert">
                                Não foi possível enviar sua mensagem. Verifique sua conexão e tente novamente.
                            </p>
                        )}

                        <div className={styles.linha}>
                            <div className={styles.campo}>
                                <label htmlFor="nome">Nome</label>
                                <input type="text" autoComplete="name" maxLength={MAX_NOME} {...propsDoCampo("nome")} />
                                {mensagemDeErro("nome")}
                            </div>

                            <div className={styles.campo}>
                                <label htmlFor="email">E-mail</label>
                                <input type="email" autoComplete="email" maxLength={MAX_EMAIL} {...propsDoCampo("email")} />
                                {mensagemDeErro("email")}
                            </div>
                        </div>

                        <div className={styles.campo}>
                            <label htmlFor="assunto">Assunto</label>
                            <select {...propsDoCampo("assunto")}>
                                <option value="" disabled>
                                    Selecione um assunto
                                </option>
                                {ASSUNTOS.map((assunto) => (
                                    <option key={assunto} value={assunto}>
                                        {assunto}
                                    </option>
                                ))}
                            </select>
                            {mensagemDeErro("assunto")}
                        </div>

                        <div className={styles.campo}>
                            <label htmlFor="mensagem">Mensagem</label>
                            <textarea rows={6} maxLength={MAX_MENSAGEM} {...propsDoCampo("mensagem")} />
                            {mensagemDeErro("mensagem")}
                        </div>

                        <button
                            type="submit"
                            className={styles.botao}
                            disabled={enviando}
                        >
                            <Image src={iconContato} alt="" />
                            {enviando ? "Enviando..." : "Enviar mensagem"}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}
