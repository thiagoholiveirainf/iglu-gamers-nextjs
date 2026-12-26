import Link from "next/link";
import * as maisComentadasStyles from "./index.module.css";

export default function MaisComentadas({ noticias }) {
    if (noticias.length === 0) {
        return null;
    }

    return (
        <section className={maisComentadasStyles.container}>
            <h2 className={maisComentadasStyles.titulo}>Mais comentadas</h2>

            <ol className={maisComentadasStyles.lista}>
                {noticias.map(({ id, titulo, total }) => (
                    <li key={id}>
                        <Link href={`/noticia/${id}`} className={maisComentadasStyles.link}>
                            <span>{titulo}</span>
                            <span className={maisComentadasStyles.total}>
                                {total} {total === 1 ? "comentário" : "comentários"}
                            </span>
                        </Link>
                    </li>
                ))}
            </ol>
        </section>
    );
}
