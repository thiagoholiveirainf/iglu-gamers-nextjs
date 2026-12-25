import * as footerStyles from "./index.module.css";
import Image from "next/image";
import Link from "next/link";
import logo from "../../public/images/logo.svg";


export default function Footer() {
    return (
        <footer className={footerStyles.footer}>
            <div className={footerStyles.container}>
                <div className={footerStyles.logo}>
                    <Image src={logo} alt=""/>
                    <div className={footerStyles.titulos}>
                        <Link href="/">
                            <p className={footerStyles.nome}>IGLU <span className={footerStyles.destaque}>GAMERS</span></p>
                            <p className={footerStyles.slogan}>Jogando com os pinguins</p>
                        </Link>
                    </div>
                </div>
                <p>Notícias para quem escolheu jogar com o lado livre da força.</p>
            </div>
        </footer>
    )
}
