import fs from "fs";
import path from "path";
import matter from "gray-matter";

const DIRETORIO_NOTICIAS = path.join(process.cwd(), "content/noticias");

function formatarData(data) {
    return new Date(data).toLocaleDateString("pt-BR", { timeZone: "UTC" });
}

function getTodasNoticias() {
    const arquivos = fs
        .readdirSync(DIRETORIO_NOTICIAS)
        .filter((arquivo) => arquivo.endsWith(".mdx"));

    const noticias = arquivos.map((arquivo) => {
        const conteudoArquivo = fs.readFileSync(
            path.join(DIRETORIO_NOTICIAS, arquivo),
            "utf8"
        );
        const { data: frontmatter, content: excerpt } = matter(conteudoArquivo);

        return {
            id: frontmatter.slug,
            excerpt,
            frontmatter: {
                ...frontmatter,
                dataOrdenacao: frontmatter.date,
                date: formatarData(frontmatter.date),
            },
        };
    });

    noticias.sort(
        (a, b) =>
            new Date(b.frontmatter.dataOrdenacao) -
            new Date(a.frontmatter.dataOrdenacao)
    );

    return noticias;
}

export function getNoticias({ limit } = {}) {
    const noticias = getTodasNoticias();

    return typeof limit === "number" ? noticias.slice(0, limit) : noticias;
}

export function getNoticiaPorSlug(slug) {
    return getTodasNoticias().find((noticia) => noticia.id === slug);
}

export const POR_PAGINA = 6;

export function getNoticiasPaginadas({ pagina = 1, porPagina = POR_PAGINA } = {}) {
    const todasNoticias = getTodasNoticias();
    const numPaginas = Math.max(1, Math.ceil(todasNoticias.length / porPagina));

    const inicio = (pagina - 1) * porPagina;
    const noticias = todasNoticias.slice(inicio, inicio + porPagina);

    return { noticias, numPaginas };
}
