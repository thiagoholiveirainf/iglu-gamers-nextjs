import * as headerStyles from "./index.module.css";
import logo from "../../public/images/logo.svg";
import iconContato from "../../public/images/icon-contato.svg";
import Image from "next/image";
import Link from "next/link";
import MenuUsuario from "../menuUsuario";

export default function Header({active}) {
    return (
        <header className={headerStyles.header}>
            <div className={headerStyles.container}>

                <Link href="/">
                    <div className={headerStyles.logo}>
                        <Image src={logo} alt=""/>
                        <div className={headerStyles.titulos}>
                            <p className={headerStyles.nome}>IGLU <span className={headerStyles.destaque}>GAMERS</span></p>
                            <p className={headerStyles.slogan}>Jogando com os pinguins</p>
                        </div>
                    </div>
                </Link>

                <nav aria-label="Principal">
                    <ul>
                        <li>
                            <Link
                                href="/noticias/"
                                className={active === "noticias" ? headerStyles.ativo : undefined}
                                aria-current={active === "noticias" ? "page" : undefined}
                            >
                                Notícias
                            </Link>
                        </li>
                    </ul>
                </nav>

                <MenuUsuario/>

                <Link href="/contato/" className={headerStyles.botaoContato}>
                    <Image src={iconContato} alt=""/>
                    Contato
                </Link>
            </div>
        </header>
    )
}
