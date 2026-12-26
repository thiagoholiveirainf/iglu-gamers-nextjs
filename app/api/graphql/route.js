import { GraphQLError } from "graphql";
import { createSchema, createYoga } from "graphql-yoga";
import { buscarComentarios, salvarComentario } from "../../../lib/comentarios";
import { getNoticiaPorSlug } from "../../../lib/noticias";
import { getUsuario } from "../../../lib/sessao";
import { validarComentario } from "../../../lib/validacao";

const typeDefs = /* GraphQL */ `
    type Usuario {
        id: ID!
        nome: String!
        email: String!
    }

    type Comentario {
        id: ID!
        autorNome: String!
        texto: String!
        criadoEm: String!
    }

    type ListaDeComentarios {
        comentarios: [Comentario!]!
        temMais: Boolean!
    }

    type Query {
        "Quem está logado, ou null."
        eu: Usuario
        comentarios(noticiaId: ID!, quantidade: Int! = 20): ListaDeComentarios!
    }

    type Mutation {
        "Exige login."
        publicarComentario(noticiaId: ID!, texto: String!): Comentario!
    }
`;

function falhar(mensagem, code, status) {
    throw new GraphQLError(mensagem, { extensions: { code, http: { status } } });
}

async function exigirUsuario() {
    return (await getUsuario()) ?? falhar("Entre para continuar.", "UNAUTHENTICATED", 401);
}

function exigirNoticia(noticiaId) {
    return getNoticiaPorSlug(noticiaId) ?? falhar("Notícia não encontrada.", "NOT_FOUND", 404);
}

const resolvers = {
    Query: {
        eu: () => getUsuario(),
        comentarios: (_parent, { noticiaId, quantidade }) => {
            exigirNoticia(noticiaId);
            return buscarComentarios(noticiaId, quantidade);
        },
    },
    Mutation: {
        publicarComentario: async (_parent, { noticiaId, texto }) => {
            const usuario = await exigirUsuario();
            exigirNoticia(noticiaId);

            const { texto: erro } = validarComentario({ texto });

            if (erro) {
                falhar(erro, "BAD_USER_INPUT", 400);
            }

            return salvarComentario(noticiaId, usuario, texto.trim());
        },
    },
};

const { handleRequest } = createYoga({
    schema: createSchema({ typeDefs, resolvers }),
    graphqlEndpoint: "/api/graphql",
    graphiql: process.env.NODE_ENV !== "production",
    fetchAPI: { Request, Response },
});

export { handleRequest as GET, handleRequest as POST };
