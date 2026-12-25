import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import * as styles from "./index.module.css";

// Imagens dentro do texto: loading="lazy" só baixa o arquivo quando
// o leitor se aproxima dele. As fotos seguem o tamanho das capas, 1200x800.
function ImagemDoTexto({ src, alt, title }) {
    return (
        <figure className={styles.figura}>
            <Image
                src={src}
                alt={alt ?? ""}
                width={1200}
                height={800}
                loading="lazy"
                sizes="(max-width: 800px) 100vw, 800px"
            />
            {title && <figcaption>{title}</figcaption>}
        </figure>
    );
}

// O Markdown coloca imagens dentro de <p>, que não aceita <figure>.
function Paragrafo({ node, children }) {
    const soImagem = node.children.length === 1 && node.children[0].tagName === "img";

    return soImagem ? children : <p>{children}</p>;
}

const COMPONENTES = {
    img: ImagemDoTexto,
    p: Paragrafo,
};

export function NoticiaCarregando() {
    return (
        <div className={`${styles.container} ${styles.carregando}`} role="status">
            Carregando notícia...
        </div>
    );
}

export default function NoticiaCompleta({ noticia }) {
    const { title, excerpt, date, dataOrdenacao, card, card_alt } = noticia.frontmatter;

    return (
        <article className={styles.container}>
            <time className={styles.data} dateTime={dataOrdenacao}>{date}</time>
            <h1>{title}</h1>
            <p className={styles.resumo}>{excerpt}</p>
            <div className={styles.divisoria}></div>

            <Image
                src={card}
                alt={card_alt}
                width={1200}
                height={800}
                preload
                sizes="(max-width: 800px) 100vw, 800px"
                className={styles.capa}
            />

            <div className={styles.conteudo}>
                <Markdown components={COMPONENTES}>{noticia.excerpt}</Markdown>
            </div>

            <Link href="/noticias/" className={styles.voltar}>
                ← Ver todas as notícias
            </Link>
        </article>
    );
}
