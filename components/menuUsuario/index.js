"use client";

import Link from "next/link";
import { useSessao } from "../sessao";
import * as styles from "./index.module.css";

export default function MenuUsuario() {
    const { usuario, carregando, sair } = useSessao();

    if (usuario) {
        return (
            <div className={styles.menu}>
                <span className={styles.nome} title={usuario.nome}>Olá, {usuario.nome}</span>
                <button type="button" className={styles.item} onClick={sair}>
                    Sair
                </button>
            </div>
        );
    }

    // Enquanto a sessão carrega, reserva o espaço sem mostrar "Entrar" a quem já entrou.
    return (
        <div className={`${styles.menu} ${carregando ? styles.carregando : ""}`}>
            <Link href="/entrar/" className={styles.item}>Entrar</Link>
            <Link href="/cadastro/" className={styles.item}>Cadastrar</Link>
        </div>
    );
}
