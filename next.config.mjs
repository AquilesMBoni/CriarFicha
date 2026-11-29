/**
 * Export estático para o GitHub Pages.
 *
 * O site fica em https://<usuario>.github.io/CriarFicha/, então em produção todas
 * as rotas e arquivos precisam do prefixo "/CriarFicha". Se um dia usar domínio
 * próprio (ou um repositório <usuario>.github.io), defina NEXT_PUBLIC_BASE_PATH="".
 */
const isProd = process.env.NODE_ENV === 'production';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (isProd ? '/CriarFicha' : '');

const nextConfig = {
    output: 'export',
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
    reactStrictMode: true,
    env: {
        NEXT_PUBLIC_BASE_PATH: basePath
    }
};

export default nextConfig;
