"use server";

import { FieldValue } from "firebase-admin/firestore";
import { getAdminFirestore } from "../lib/firebase-admin";
import { paraTexto, validarContato } from "../lib/validacao";

// Devolve { erros: { campo: mensagem } }, vazio quando a mensagem foi salva.
export async function enviarContato(formData) {
    // Campo escondido: só robôs preenchem. Finge que deu certo para não dar pistas.
    if (formData.get("bot-field")) {
        return { erros: {} };
    }

    const dados = {
        nome: paraTexto(formData.get("nome")).trim(),
        email: paraTexto(formData.get("email")).trim(),
        assunto: paraTexto(formData.get("assunto")),
        mensagem: paraTexto(formData.get("mensagem")).trim(),
    };
    const erros = validarContato(dados);

    if (Object.keys(erros).length === 0) {
        await getAdminFirestore().collection("mensagens").add({
            ...dados,
            criadoEm: FieldValue.serverTimestamp(),
        });
    }

    return { erros };
}
