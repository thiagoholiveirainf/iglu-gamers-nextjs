"use client";

import { useSessao } from "../sessao";

export default function BotaoSair({ className }) {
    const { sair } = useSessao();

    return (
        <button type="button" className={className} onClick={sair}>
            Sair
        </button>
    );
}
