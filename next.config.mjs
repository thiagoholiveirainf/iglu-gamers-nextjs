/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // A API e a home (refeita por ISR) leem as notícias do disco também em produção.
  outputFileTracingIncludes: {
    "/": ["./content/noticias/**/*"],
    "/api/graphql": ["./content/noticias/**/*"],
  },
};

export default nextConfig;
