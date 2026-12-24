import Layout from "../../components/layout";
import Header from "../../components/header";
import Footer from "../../components/footer";
import FormContato from "../../components/formContato";
import gerarMetadata from "../../components/seo";

export const metadata = gerarMetadata({
    title: "Contato",
    pathname: "/contato/",
});

export default function ContatoPage() {
    return (
        <Layout>
            <Header active="contato"/>
            <FormContato/>
            <Footer/>
        </Layout>
    );
}
