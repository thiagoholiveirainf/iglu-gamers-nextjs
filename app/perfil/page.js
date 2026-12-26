import { redirect } from "next/navigation";
import Layout from "../../components/layout";
import Header from "../../components/header";
import Footer from "../../components/footer";
import Perfil from "../../components/perfil";
import gerarMetadata from "../../components/seo";
import { getContaLogada } from "../../lib/sessao";

export const metadata = gerarMetadata({
    title: "Meu perfil",
    pathname: "/perfil/",
    noindex: true,
});

// SSR: a página depende do cookie de quem pede, então é gerada no servidor a cada acesso.
// O false avisa o Next.js que a navegação para cá pode esperar essa resposta.
export const instant = false;

export default async function PerfilPage() {
    const usuario = await getContaLogada();

    if (!usuario) {
        redirect("/entrar/?voltar=/perfil/");
    }

    return (
        <Layout>
            <Header/>
            <Perfil usuario={usuario}/>
            <Footer/>
        </Layout>
    );
}
