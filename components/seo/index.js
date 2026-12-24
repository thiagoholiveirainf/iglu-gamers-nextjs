import siteMetadata from "../../lib/site-metadata";

export default function gerarMetadata({
    title,
    description,
    image,
    pathname = "/",
    type = "website",
    noindex = false,
} = {}) {
    const tituloCompleto = title ? `${title} | ${siteMetadata.title}` : siteMetadata.title;
    const descricao = description || siteMetadata.description;
    const imagem = image || siteMetadata.image;
    const imagemUrl = imagem.startsWith("http") ? imagem : `${siteMetadata.siteUrl}${imagem}`;
    const url = `${siteMetadata.siteUrl}${pathname}`;

    return {
        title: tituloCompleto,
        description: descricao,
        metadataBase: new URL(siteMetadata.siteUrl),
        alternates: {
            canonical: url,
        },
        robots: noindex ? {index: false, follow: false} : undefined,
        openGraph: {
            siteName: siteMetadata.title,
            locale: siteMetadata.locale,
            type,
            title: tituloCompleto,
            description: descricao,
            url,
            images: [imagemUrl],
        },
        twitter: {
            card: "summary_large_image",
            title: tituloCompleto,
            description: descricao,
            images: [imagemUrl],
        },
    };
}
