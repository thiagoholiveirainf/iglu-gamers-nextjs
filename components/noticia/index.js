import * as noticiaStyles from "./index.module.css";
import iconSeta from '../../public/images/icon-seta-dark.svg';
import Image from "next/image";
import Link from "next/link";


export default function Noticia({ children, nivelTitulo = 3 }) {

    const Titulo = `h${nivelTitulo}`;

    return (
        <article className={noticiaStyles.container}>
            <Link href={`/noticia/${children.frontmatter.slug}`}>
                <Image
                    src={children.frontmatter.card}
                    alt={children.frontmatter.card_alt}
                    width={600}
                    height={400}
                    className={noticiaStyles.capa}
                />
                <div className={noticiaStyles.containerText}>
                    <p className={noticiaStyles.data}>{children.frontmatter.date}</p>
                    <Titulo className={noticiaStyles.titulo}>{children.frontmatter.title}</Titulo>
                    <p>{children.frontmatter.excerpt}</p>
                    <div className={noticiaStyles.divisoria}>
                        Leia matéria completa <Image src={iconSeta} alt=""/>
                    </div>
                </div>
            </Link>
        </article>
    );
}
