"use client";

import { createContext, useContext } from "react";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { abrirSessao, criarConta, encerrarSessao } from "../../actions/sessao";
import { getFirebaseAuth } from "../../lib/firebase";

const EU = gql`
    query Eu {
        eu {
            id
            nome
            email
        }
    }
`;

const SessaoContext = createContext(null);

export default function SessaoProvider({ children }) {
    // Quem sabe da sessão é o servidor. ssr: false mantém as páginas estáticas:
    // a pergunta só é feita no navegador.
    const { data, loading, refetch } = useQuery(EU, { ssr: false });

    // Só cria o cookie: depois de entrar, recarregue a página para a sessão aparecer.
    async function entrar({ email, senha }) {
        const auth = getFirebaseAuth();

        try {
            const { user } = await signInWithEmailAndPassword(auth, email, senha);
            await abrirSessao(await user.getIdToken());
        } finally {
            // Daqui em diante vale o cookie; o Firebase não precisa lembrar de ninguém.
            await signOut(auth);
        }
    }

    // Devolve { campo: mensagem } quando o servidor recusa algum valor.
    async function cadastrar(valores) {
        const { erros } = await criarConta(valores);

        if (Object.keys(erros).length > 0) {
            return erros;
        }

        await entrar(valores);
    }

    async function sair() {
        await encerrarSessao();
        await refetch();
    }

    return (
        <SessaoContext value={{ usuario: data?.eu ?? null, carregando: loading, cadastrar, entrar, sair }}>
            {children}
        </SessaoContext>
    );
}

// usuario: { id, nome, email } ou null. Enquanto carregando for true, ainda não se sabe.
export function useSessao() {
    const sessao = useContext(SessaoContext);

    if (!sessao) {
        throw new Error("useSessao precisa estar dentro de <SessaoProvider>.");
    }

    return sessao;
}
