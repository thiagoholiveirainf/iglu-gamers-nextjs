import Layout from "../components/layout";
import Header from "../components/header";
import Footer from "../components/footer";
import Hero from "../components/hero";
import Noticias from "../components/noticias";
import gerarMetadata from "../components/seo";
import { getNoticias } from "../lib/noticias";

export const metadata = gerarMetadata();

export default function Home() {
    const noticias = getNoticias({ limit: 3 });

    return (
        <Layout>
            <Header/>
            <Hero/>
            <Noticias
                titulo="Últimas notícias"
                nodes={noticias}
                linkVerTodas="/noticias/"
            />
            <Footer/>
        </Layout>
    )
}
