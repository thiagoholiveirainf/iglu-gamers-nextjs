"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
    createUserWithEmailAndPassword,
    onIdTokenChanged,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from "firebase/auth";
import { getFirebaseAuth } from "../../lib/firebase";

const SessaoContext = createContext(null);

function paraUsuario(user) {
    return user && {
        id: user.uid,
        nome: user.displayName || "Leitor",
        email: user.email,
    };
}

export default function SessaoProvider({ children }) {
    const [sessao, setSessao] = useState({ usuario: null, carregando: true });
    const cadastrando = useRef(false);

    useEffect(() => {
        function atualizar(user) {
            // A conta nasce sem nome; cadastrar() publica a sessão depois de gravá-lo.
            if (!cadastrando.current) {
                setSessao({ usuario: paraUsuario(user), carregando: false });
            }
        }

        try {
            return onIdTokenChanged(getFirebaseAuth(), atualizar);
        } catch (erro) {
            // Sem as variáveis do Firebase o site continua no ar, só que sem login.
            console.error(erro);
            atualizar(null);
        }
    }, []);

    async function cadastrar({ nome, email, senha }) {
        const auth = getFirebaseAuth();
        cadastrando.current = true;

        try {
            const { user } = await createUserWithEmailAndPassword(auth, email, senha);

            // Aqui a conta já existe: uma falha ao gravar o nome não desfaz o cadastro.
            try {
                await updateProfile(user, { displayName: nome });
                // O token foi emitido antes do nome; renova para que ele passe a incluí-lo.
                await user.getIdToken(true);
            } catch (erro) {
                console.error(erro);
            }
        } finally {
            cadastrando.current = false;
            setSessao({ usuario: paraUsuario(auth.currentUser), carregando: false });
        }
    }

    async function entrar({ email, senha }) {
        await signInWithEmailAndPassword(getFirebaseAuth(), email, senha);
    }

    async function sair() {
        await signOut(getFirebaseAuth());
    }

    return (
        <SessaoContext value={{ ...sessao, cadastrar, entrar, sair }}>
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
