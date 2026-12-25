"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { useSessao } from "../sessao";
import { buscarComentarios, MAX_COMENTARIO, publicarComentario } from "../../lib/comentarios";
import * as formStyles from "../formContato/index.module.css";
import * as styles from "./index.module.css";

const POR_VEZ = 20;

const FORMATO_DATA = { dateStyle: "long", timeStyle: "short" };

// O Next.js mantém no DOM as páginas já visitadas: o id precisa ser único por notícia.
function getAncora(noticiaId) {
    return `comentarios-${noticiaId}`;
}

function FormComentario({ noticiaId, usuario, onPublicar }) {
    const id = useId();
    const [texto, setTexto] = useState("");
    const [erro, setErro] = useState("");
    const [status, setStatus] = useState("idle");

    function handleChange(event) {
        setTexto(event.target.value);
        setErro("");
        setStatus("idle");
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!texto.trim()) {
            setErro("Escreva seu comentário.");
            return;
        }

        setStatus("enviando");

        try {
            await publicarComentario(noticiaId, usuario, texto.trim());
            setTexto("");
            setStatus("sucesso");
            onPublicar();
        } catch (falha) {
            console.error(falha);
            setStatus("falha");
        }
    }

    return (
        <form className={`${formStyles.form} ${styles.caixa}`} onSubmit={handleSubmit} method="POST" noValidate>
            {status === "falha" && (
                <p className={formStyles.falha} role="alert">
                    Não foi possível publicar seu comentário. Tente novamente em instantes.
                </p>
            )}

            <div className={formStyles.campo}>
                <label htmlFor={id}>Comentar como {usuario.nome}</label>
                <textarea
                    id={id}
                    name="comentario"
                    rows={4}
                    maxLength={MAX_COMENTARIO}
                    value={texto}
                    onChange={handleChange}
                    readOnly={status === "enviando"}
                    aria-invalid={Boolean(erro)}
                    aria-describedby={`${id}-${erro ? "erro" : "contador"}`}
                    className={erro ? formStyles.campoInvalido : undefined}
                />
                {erro && (
                    <span id={`${id}-erro`} className={formStyles.erro}>{erro}</span>
                )}
                <span id={`${id}-contador`} className={styles.contador}>
                    {texto.length}/{MAX_COMENTARIO}
                </span>
            </div>

            <button type="submit" className={formStyles.botao} disabled={status === "enviando"}>
                {status === "enviando" ? "Publicando..." : "Publicar comentário"}
            </button>

            <p className={styles.publicado} role="status">
                {status === "sucesso" && "Comentário publicado!"}
            </p>
        </form>
    );
}

function ConviteParaEntrar({ noticiaId }) {
    const voltar = `?voltar=${encodeURIComponent(`/noticia/${noticiaId}#${getAncora(noticiaId)}`)}`;

    return (
        <p className={`${styles.caixa} ${styles.convite}`}>
            <Link href={`/entrar/${voltar}`}>Entre</Link> ou{" "}
            <Link href={`/cadastro/${voltar}`}>crie uma conta</Link> para comentar.
        </p>
    );
}

export default function Comentarios({ noticiaId }) {
    const ancora = getAncora(noticiaId);
    const { usuario, carregando } = useSessao();
    const [lista, setLista] = useState({ comentarios: [], temMais: false });
    const [status, setStatus] = useState("carregando");
    const [quantidade, setQuantidade] = useState(POR_VEZ);
    const [versao, setVersao] = useState(0);

    // Mudar a versão busca a lista de novo.
    function recarregar() {
        setVersao((atual) => atual + 1);
    }

    useEffect(() => {
        let ativo = true;

        buscarComentarios(noticiaId, quantidade)
            .then((resultado) => {
                if (ativo) {
                    setLista(resultado);
                    setStatus("pronto");
                }
            })
            .catch((erro) => {
                console.error(erro);
                if (ativo) {
                    setStatus("falha");
                }
            });

        return () => {
            ativo = false;
        };
    }, [noticiaId, quantidade, versao]);

    return (
        <section id={ancora} className={styles.container} aria-labelledby={`${ancora}-titulo`}>
            <h2 id={`${ancora}-titulo`}>Comentários</h2>

            {usuario && (
                <FormComentario
                    key={usuario.id}
                    noticiaId={noticiaId}
                    usuario={usuario}
                    onPublicar={recarregar}
                />
            )}
            {!usuario && !carregando && <ConviteParaEntrar noticiaId={noticiaId}/>}

            {status === "carregando" && <p className={styles.aviso}>Carregando comentários...</p>}

            {status === "falha" && (
                <p className={styles.aviso} role="alert">
                    Não foi possível carregar os comentários.{" "}
                    <button type="button" className={styles.link} onClick={recarregar}>
                        Tentar novamente
                    </button>
                </p>
            )}

            {status === "pronto" && lista.comentarios.length === 0 && (
                <p className={styles.aviso}>Ninguém comentou ainda. Que tal começar a conversa?</p>
            )}

            <ul className={styles.lista}>
                {lista.comentarios.map(({ id, autorNome, texto, criadoEm }) => (
                    <li key={id} className={styles.comentario}>
                        <p className={styles.cabecalho}>
                            <strong>{autorNome}</strong>
                            <time dateTime={criadoEm.toISOString()}>
                                {criadoEm.toLocaleString("pt-BR", FORMATO_DATA)}
                            </time>
                        </p>
                        <p className={styles.texto}>{texto}</p>
                    </li>
                ))}
            </ul>

            {lista.temMais && (
                <button
                    type="button"
                    className={formStyles.botao}
                    onClick={() => setQuantidade((atual) => atual + POR_VEZ)}
                >
                    Ver mais comentários
                </button>
            )}
        </section>
    );
}
