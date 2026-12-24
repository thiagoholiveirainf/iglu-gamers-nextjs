import { createSchema, createYoga } from "graphql-yoga";

const initialPosts = [
    {
        id: 1,
        title: "Primeiro post",
        body: "Olá amigos"
    },
    {
        id: 2,
        title: "Segundo post",
        body: "Bem vindo ao GraphQL."
    },
];

const store = globalThis;
if (!store.__next7Posts) {
    store.__next7Posts = initialPosts;
}

const typeDefs = /* GraphQL */ `
    type Post {
        id: ID!
        title: String!
        body: String!
    }

    type Query {
        posts: [Post!]!
        post(id: ID!): Post
    }

    type Mutation {
        createPost(title: String!, body: String!): Post!
    }
`;

const resolvers = {
    Query: {
        posts: () => store.__next7Posts,
        post: (_parent, { id }) =>
            store.__next7Posts.find((post) => String(post.id) === String(id)),
    },
    Mutation: {
        createPost: (_parent, { title, body }) => {
            const post = { id: store.__next7Posts.length + 1, title, body };
            store.__next7Posts.push(post);
            return post;
        },
    },
};

const schema = createSchema({ typeDefs, resolvers });

const { handleRequest } = createYoga({
    schema,
    graphqlEndpoint: "/api/posts",
    fetchAPI: { Request, Response },
});

export { handleRequest as GET, handleRequest as POST };
