import Noticia from "../noticia";
import * as noticiasStyles from "./index.module.css";
import Link from "next/link";


export default function Noticias({titulo, nodes, linkVerTodas, nivelTitulo = 2, children}) {
    const Titulo = `h${nivelTitulo}`;

    return (
        <section className={noticiasStyles.container}>

            <Titulo className={noticiasStyles.titulo}>{titulo}</Titulo>
            <div className={noticiasStyles.divisoria}></div>

            <ul className={noticiasStyles.noticias}>
                {
                    nodes.map((node) => (
                        <li key={node.id}>
                            <Noticia nivelTitulo={nivelTitulo + 1}>{node}</Noticia>
                        </li>
                    ))
                }
            </ul>

            {linkVerTodas && (
                <Link href={linkVerTodas} className={noticiasStyles.verTodas}>
                    Ver todas as notícias →
                </Link>
            )}

            {children}
        </section>
    )
}
