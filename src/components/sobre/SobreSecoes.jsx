'use client';

import { useEffect, useRef } from 'react';
import { asset } from '@/lib/asset';
import CartaSumo from '@/components/ui/CartaSumo';
import Paragrafos from '@/components/ui/Paragrafos';

const SECOES = [
    {
        titulo: 'D20 CULTURE',
        imagem: '/img/d20_logo.webp',
        alt: 'Logo da D20',
        /* Carta de sumô escondida numa face do dado */
        carta: 'dado-d20',
        texto:
            'A D20 Culture é uma empresa brasileira dedicada à criação e ao desenvolvimento de experiências no universo geek. Com atuação no mercado de jogos e entretenimento, a empresa transforma grandes universos em novas experiências, conectando histórias, criatividade e jogadores.\n\nNeste projeto, assume o desenvolvimento do RPG de mesa de Ben 10, levando esse universo para uma nova forma de aventura e exploração.'
    },
    {
        titulo: 'MAN OF ACTION',
        imagem: '/img/ManOfAction.webp',
        alt: 'Logo Man of Action',
        invertido: true,
        texto:
            'Man of Action Entertainment é o coletivo criativo responsável pela criação de Ben 10, formado pelos quadrinistas e roteiristas Joe Casey, Joe Kelly, Duncan Rouleau e Steven T. Seagle. Desde sua fundação, em 2000, o grupo desenvolve histórias e personagens que conquistaram públicos ao redor do mundo.\n\nSua participação neste projeto conecta o RPG às origens e à identidade criativa do universo de Ben 10.'
    }
];

/** Seções "fixas" que esmaecem conforme a rolagem avança. */
export default function SobreSecoes() {
    const secoesRef = useRef([]);

    useEffect(() => {
        const atualizar = () => {
            const alturaJanela = window.innerHeight;
            const secoes = secoesRef.current.filter(Boolean);
            secoes.forEach((secao, indice) => {
                const texto = secao.querySelector('.fade-text');
                const imagem = secao.querySelector('.fade-image');
                /* A última seção fica sempre visível no final da página */
                if (indice === secoes.length - 1) {
                    texto.style.opacity = 1;
                    imagem.style.opacity = 1;
                    return;
                }
                const rect = secao.getBoundingClientRect();
                const distancia = Math.max(1, secao.offsetHeight - alturaJanela * 0.5);
                const progresso = Math.max(0, Math.min(1, -rect.top / distancia));
                texto.style.opacity = Math.max(0, Math.min(1, 1 - Math.max(0, (progresso - 0.35) / 0.45)));
                imagem.style.opacity = Math.max(0, Math.min(1, 1 - Math.max(0, (progresso - 0.55) / 0.4)));
            });
        };
        window.addEventListener('scroll', atualizar, { passive: true });
        window.addEventListener('resize', atualizar);
        atualizar();
        return () => {
            window.removeEventListener('scroll', atualizar);
            window.removeEventListener('resize', atualizar);
        };
    }, []);

    return (
        <main className="sobre-main">
            {SECOES.map((s, i) => (
                <section key={s.titulo} className="sobre-secao" ref={el => (secoesRef.current[i] = el)}>
                    <div className={`sobre-conteudo${s.invertido ? ' sobre-conteudo--invertido' : ''}`}>
                        <div className="sobre-imagem fade-image">
                            <span className="sobre-imagem-quadro">
                                <img src={asset(s.imagem)} alt={s.alt} />
                                {s.carta && <CartaSumo id={s.carta} className="carta-sumo-escondida--d20" rotacao={28} />}
                            </span>
                        </div>
                        <div className="sobre-texto fade-text">
                            <h2>{s.titulo}</h2>
                            <Paragrafos texto={s.texto} />
                        </div>
                    </div>
                </section>
            ))}
        </main>
    );
}
