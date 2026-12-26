"use client";

import { useState } from "react";
import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

export default function Apollo({ children }) {
    const [cliente] = useState(() => new ApolloClient({
        link: new HttpLink({ uri: "/api/graphql" }),
        cache: new InMemoryCache(),
    }));

    return <ApolloProvider client={cliente}>{children}</ApolloProvider>;
}
