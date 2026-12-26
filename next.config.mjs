/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // A API lê as notícias do disco para conferir se elas existem.
  outputFileTracingIncludes: {
    "/api/graphql": ["./content/noticias/**/*"],
  },
};

export default nextConfig;
