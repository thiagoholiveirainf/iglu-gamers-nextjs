import Layout from "../../components/layout";
import Header from "../../components/header";
import Footer from "../../components/footer";
import Noticias from "../../components/noticias";
import Paginacao from "../../components/paginacao";
import gerarMetadata from "../../components/seo";
import { getNoticiasPaginadas } from "../../lib/noticias";

export const metadata = gerarMetadata({
    title: "Notícias",
    pathname: "/noticias/",
});

export default function NoticiasPage() {
    const { noticias, numPaginas } = getNoticiasPaginadas({ pagina: 1 });

    return (
        <Layout>
            <Header active="noticias"/>
            <Noticias titulo="Notícias" nodes={noticias}>
                <Paginacao
                    paginaAtual={1}
                    numPaginas={numPaginas}
                    caminhoBase="/noticias"
                />
            </Noticias>
            <Footer/>
        </Layout>
    );
}
