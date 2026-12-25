import Layout from "../../components/layout";
import Header from "../../components/header";
import Footer from "../../components/footer";
import FormCadastro from "../../components/formCadastro";
import gerarMetadata from "../../components/seo";

export const metadata = gerarMetadata({
    title: "Criar conta",
    pathname: "/cadastro/",
});

export default function CadastroPage() {
    return (
        <Layout>
            <Header/>
            <FormCadastro/>
            <Footer/>
        </Layout>
    );
}
