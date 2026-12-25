import Layout from "../../components/layout";
import Header from "../../components/header";
import Footer from "../../components/footer";
import FormLogin from "../../components/formLogin";
import gerarMetadata from "../../components/seo";

export const metadata = gerarMetadata({
    title: "Entrar",
    pathname: "/entrar/",
});

export default function LoginPage() {
    return (
        <Layout>
            <Header/>
            <FormLogin/>
            <Footer/>
        </Layout>
    );
}
