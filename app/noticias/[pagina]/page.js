import { Suspense } from "react";
import { notFound } from "next/navigation";
import Layout from "../../../components/layout";
import Header from "../../../components/header";
import Footer from "../../../components/footer";
import Noticias from "../../../components/noticias";
import Paginacao from "../../../components/paginacao";
import gerarMetadata from "../../../components/seo";
import { getNoticiasPaginadas } from "../../../lib/noticias";

export async function generateStaticParams() {
    const { numPaginas } = getNoticiasPaginadas({ pagina: 1 });

    if (numPaginas < 2) {
        return [{ pagina: "__placeholder__" }];
    }

    return Array.from({ length: numPaginas - 1 }, (_, i) => ({
        pagina: String(i + 2),
    }));
}

export async function generateMetadata({ params }) {
    const { pagina } = await params;

    return gerarMetadata({
        title: `Notícias - Página ${pagina}`,
        pathname: `/noticias/${pagina}/`,
    });
}

async function ListaDeNoticias({ params }) {
    const { pagina } = await params;
    const paginaAtual = Number(pagina);

    if (!Number.isInteger(paginaAtual) || paginaAtual < 2) {
        notFound();
    }

    const { noticias, numPaginas } = getNoticiasPaginadas({ pagina: paginaAtual });

    if (paginaAtual > numPaginas) {
        notFound();
    }

    return (
        <Noticias titulo="Notícias" nodes={noticias}>
            <Paginacao
                paginaAtual={paginaAtual}
                numPaginas={numPaginas}
                caminhoBase="/noticias"
            />
        </Noticias>
    );
}

export default function NoticiasPaginaPage({ params }) {
    return (
        <Layout>
            <Header active="noticias"/>
            <Suspense fallback={<Noticias titulo="Notícias" nodes={[]}/>}>
                <ListaDeNoticias params={params}/>
            </Suspense>
            <Footer/>
        </Layout>
    );
}
