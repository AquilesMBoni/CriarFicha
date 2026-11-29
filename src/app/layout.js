import '@/styles/globals.css';
import Providers from '@/components/layout/Providers';
import OmnitrixMenu from '@/components/layout/OmnitrixMenu';
import RastroBolhas from '@/components/layout/RastroBolhas';
import VoltarTopo from '@/components/layout/VoltarTopo';
import IntroCarregamento from '@/components/layout/IntroCarregamento';
import { asset } from '@/lib/asset';

export const metadata = {
    title: {
        default: 'Ben 10 Beyond — Criador de Fichas',
        template: '%s — Ben 10 Beyond'
    },
    description:
        'Criador de fichas de fã para Ben 10 Beyond: The Roleplaying Game. Escolha Tier, planeta, espécie, arquétipo, atributos e gere a ficha em PDF editável.',
    icons: { icon: asset('/img/icone.png') }
};

export const viewport = {
    themeColor: '#050805'
};

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR">
            <head>
                {/* Fontes Grobold (títulos) e Galpon (textos) */}
                <link rel="preconnect" href="https://fonts.cdnfonts.com" />
                <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/grobold" />
                <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/galpon" />
            </head>
            <body>
                <Providers>
                    <IntroCarregamento />
                    <OmnitrixMenu />
                    {children}
                    <VoltarTopo />
                    <RastroBolhas />
                </Providers>
            </body>
        </html>
    );
}
