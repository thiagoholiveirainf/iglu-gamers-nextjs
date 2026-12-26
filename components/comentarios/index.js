"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CombinedGraphQLErrors, gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";
import { useSessao } from "../sessao";
import { MAX_COMENTARIO, validarComentario } from "../../lib/validacao";
import * as formStyles from "../formContato/index.module.css";
import * as styles from "./index.module.css";

const COMENTARIOS = gql`
    query Comentarios($noticiaId: ID!, $quantidade: Int!) {
        comentarios(noticiaId: $noticiaId, quantidade: $quantidade) {
            temMais
            comentarios {
                id
                autorNome
                texto
                criadoEm
            }
        }
    }
`;

const PUBLICAR = gql`
    mutation PublicarComentario($noticiaId: ID!, $texto: String!) {
        publicarComentario(noticiaId: $noticiaId, texto: $texto) {
            id
        }
    }
`;

const POR_VEZ = 20;

const FALHA_GENERICA = "Não foi possível publicar seu comentário. Tente novamente em instantes.";

const FORMATO_DATA = { dateStyle: "long", timeStyle: "short" };

// Erros que a pessoa consegue resolver, a partir do código que a API devolve.
function getMensagem(falha) {
    const erro = CombinedGraphQLErrors.is(falha) ? falha.errors[0] : undefined;

    switch (erro?.extensions?.code) {
        case "UNAUTHENTICATED":
            return "Sua sessão expirou. Entre novamente para comentar.";
        case "BAD_USER_INPUT":
            return erro.message;
        default:
            return FALHA_GENERICA;
    }
}

// O Next.js mantém no DOM as páginas já visitadas: o id precisa ser único por notícia.
function getAncora(noticiaId) {
    return `comentarios-${noticiaId}`;
}

function FormComentario({ noticiaId, usuario }) {
    const id = useId();
    const [texto, setTexto] = useState("");
    const [erro, setErro] = useState("");
    const [falha, setFalha] = useState("");
    const [publicado, setPublicado] = useState(false);
    const [publicar, { loading: enviando }] = useMutation(PUBLICAR, {
        refetchQueries: [COMENTARIOS],
    });

    function handleChange(event) {
        setTexto(event.target.value);
        setErro("");
        setFalha("");
        setPublicado(false);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const { texto: novoErro } = validarComentario({ texto });

        if (novoErro) {
            setErro(novoErro);
            return;
        }

        setFalha("");

        try {
            await publicar({ variables: { noticiaId, texto: texto.trim() } });
            setTexto("");
            setPublicado(true);
        } catch (causa) {
            console.error(causa);
            setFalha(getMensagem(causa));
        }
    }

    return (
        <form className={`${formStyles.form} ${styles.caixa}`} onSubmit={handleSubmit} method="POST" noValidate>
            {falha && <p className={formStyles.falha} role="alert">{falha}</p>}

            <div className={formStyles.campo}>
                <label htmlFor={id}>Comentar como {usuario.nome}</label>
                <textarea
                    id={id}
                    name="comentario"
                    rows={4}
                    maxLength={MAX_COMENTARIO}
                    value={texto}
                    onChange={handleChange}
                    readOnly={enviando}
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

            <button type="submit" className={formStyles.botao} disabled={enviando}>
                {enviando ? "Publicando..." : "Publicar comentário"}
            </button>

            <p className={styles.publicado} role="status">
                {publicado && "Comentário publicado!"}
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
    const [quantidade, setQuantidade] = useState(POR_VEZ);
    const { data, previousData, loading, error, refetch } = useQuery(COMENTARIOS, {
        variables: { noticiaId, quantidade },
        fetchPolicy: "cache-and-network",
        ssr: false,
    });

    // Ao pedir mais comentários, os atuais continuam na tela até a resposta chegar.
    const lista = (data ?? previousData)?.comentarios;

    return (
        <section id={ancora} className={styles.container} aria-labelledby={`${ancora}-titulo`}>
            <h2 id={`${ancora}-titulo`}>Comentários</h2>

            {usuario && (
                <FormComentario
                    key={usuario.id}
                    noticiaId={noticiaId}
                    usuario={usuario}
                />
            )}
            {!usuario && !carregando && <ConviteParaEntrar noticiaId={noticiaId}/>}

            {loading && !lista && <p className={styles.aviso}>Carregando comentários...</p>}

            {error && (
                <p className={styles.aviso} role="alert">
                    Não foi possível carregar os comentários.{" "}
                    <button type="button" className={styles.link} onClick={() => refetch()}>
                        Tentar novamente
                    </button>
                </p>
            )}

            {lista?.comentarios.length === 0 && (
                <p className={styles.aviso}>Ninguém comentou ainda. Que tal começar a conversa?</p>
            )}

            <ul className={styles.lista}>
                {lista?.comentarios.map(({ id, autorNome, texto, criadoEm }) => (
                    <li key={id} className={styles.comentario}>
                        <p className={styles.cabecalho}>
                            <strong>{autorNome}</strong>
                            <time dateTime={criadoEm}>
                                {new Date(criadoEm).toLocaleString("pt-BR", FORMATO_DATA)}
                            </time>
                        </p>
                        <p className={styles.texto}>{texto}</p>
                    </li>
                ))}
            </ul>

            {lista?.temMais && (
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
