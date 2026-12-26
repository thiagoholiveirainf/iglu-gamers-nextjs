import { redirect } from "next/navigation";
import { connection } from "next/server";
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
    // Conferir a sessão depende da hora atual: isso só pode acontecer no acesso de verdade.
    await connection();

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
