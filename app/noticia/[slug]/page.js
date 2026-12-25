import { Suspense } from "react";
import { notFound } from "next/navigation";
import Layout from "../../../components/layout";
import Header from "../../../components/header";
import Footer from "../../../components/footer";
import NoticiaCompleta, { NoticiaCarregando } from "../../../components/noticiaCompleta";
import Comentarios from "../../../components/comentarios";
import gerarMetadata from "../../../components/seo";
import { getNoticiaPorSlug, getNoticias } from "../../../lib/noticias";

// Mantém a rota toda estática, para que um slug inexistente responda com status 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
    return getNoticias().map((noticia) => ({ slug: noticia.id }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const noticia = getNoticiaPorSlug(slug);

    if (!noticia) {
        return gerarMetadata({ title: "Página não encontrada", noindex: true });
    }

    const { title, excerpt, card } = noticia.frontmatter;

    return gerarMetadata({
        title,
        description: excerpt,
        image: card,
        pathname: `/noticia/${slug}/`,
        type: "article",
    });
}

async function ConteudoDaNoticia({ params }) {
    const { slug } = await params;
    const noticia = getNoticiaPorSlug(slug);

    if (!noticia) {
        notFound();
    }

    return (
        <>
            <NoticiaCompleta noticia={noticia}/>
            <Comentarios key={slug} noticiaId={slug}/>
        </>
    );
}

export default function NoticiaPage({ params }) {
    return (
        <Layout>
            <Header active="noticias"/>
            <Suspense fallback={<NoticiaCarregando/>}>
                <ConteudoDaNoticia params={params}/>
            </Suspense>
            <Footer/>
        </Layout>
    );
}
