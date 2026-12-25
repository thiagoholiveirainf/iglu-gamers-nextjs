import Layout from "../components/layout";
import Header from "../components/header";
import Footer from "../components/footer";
import NaoEncontrada from "../components/naoEncontrada";

export default function NotFound() {
    return (
        <Layout>
            <Header/>
            <NaoEncontrada/>
            <Footer/>
        </Layout>
    );
}
