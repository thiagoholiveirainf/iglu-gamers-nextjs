import Layout from "../components/layout";
import Header from "../components/header";
import Footer from "../components/footer";
import Hero from "../components/hero";
import Noticias from "../components/noticias";
import MaisComentadas from "../components/maisComentadas";
import gerarMetadata from "../components/seo";
import { getMaisComentadas } from "../lib/comentarios";
import { getNoticias } from "../lib/noticias";

export const metadata = gerarMetadata();

export default async function Home() {
    const noticias = getNoticias({ limit: 3 });
    const maisComentadas = await getMaisComentadas(3);

    return (
        <Layout>
            <Header/>
            <Hero/>
            <Noticias
                titulo="Últimas notícias"
                nodes={noticias}
                linkVerTodas="/noticias/"
            />
            <MaisComentadas noticias={maisComentadas}/>
            <Footer/>
        </Layout>
    )
}
