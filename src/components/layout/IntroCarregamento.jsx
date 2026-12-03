'use client';

import { useEffect, useRef, useState } from 'react';
import { useInterface } from '@/context/InterfaceContext';
import { asset } from '@/lib/asset';
import { dissolverEmBolhas } from '@/lib/efeitos/bolhas';
import { prefereMenosMovimento } from '@/lib/movimento';
import { useIdioma } from '@/context/IdiomaContext';
import BandeirasIdioma from '@/components/ui/BandeirasIdioma';
import { tr } from '@/lib/idioma';

/* Imagens que precisam estar prontas antes de revelar a Home */
const ASSETS_INICIAIS = [
    '/img/parallax/espaco.webp',
    '/img/parallax/horizonte_base.webp',
    '/img/parallax/nave.webp',
    '/img/parallax/chao_base.webp'
];

const TEMPO_MINIMO = 1600;
const TEMPO_MAXIMO = 7000;

function carregarImagem(src) {
    return new Promise(resolve => {
        const img = new Image();
        img.onload = img.onerror = () => resolve();
        img.src = src;
    });
}

/**
 * TELA DE CARREGAMENTO
 * "BEN 10 BEYOND" sobre o fundo espacial do parallax. Quando o site termina
 * de carregar, aparecem as bandeiras para escolher o idioma; depois da
 * escolha o título se desfaz em fumaça de bolhas e a tela some —
 * e o mesmo título rematerializa no parallax da Home.
 */
export default function IntroCarregamento() {
    const { setIntroConcluida } = useInterface();
    const tituloRef = useRef(null);
    const canvasRef = useRef(null);
    const pularRef = useRef(null);
    const escolhaRef = useRef(null);
    const { idioma, salvo, trocarIdioma } = useIdioma();
    const [fase, setFase] = useState('carregando'); // carregando → escolhendo → dissolvendo → saindo → fim
    const [progresso, setProgresso] = useState(0);

    useEffect(() => {
        let cancelado = false;
        document.documentElement.classList.add('intro-ativa');

        const tarefas = [
            ...ASSETS_INICIAIS.map(src => carregarImagem(asset(src))),
            document.fonts?.ready ?? Promise.resolve(),
            new Promise(resolve => (document.readyState === 'complete' ? resolve() : window.addEventListener('load', resolve, { once: true })))
        ];
        let concluidas = 0;
        tarefas.forEach(t =>
            t.then(() => {
                concluidas++;
                if (!cancelado) setProgresso(Math.round((concluidas / tarefas.length) * 100));
            })
        );

        const pronto = Promise.race([
            Promise.all([Promise.all(tarefas), new Promise(r => setTimeout(r, TEMPO_MINIMO))]),
            new Promise(r => setTimeout(r, TEMPO_MAXIMO))
        ]);
        const pulou = new Promise(resolve => {
            pularRef.current = resolve;
        });

        const escolheu = new Promise(resolve => {
            escolhaRef.current = resolve;
        });

        Promise.race([pronto, pulou]).then(async () => {
            if (cancelado) return;
            setProgresso(100);

            /* Escolha do idioma antes de entrar no site */
            setFase('escolhendo');
            await escolheu;
            if (cancelado) return;
            /* deixa o conteúdo remontar no idioma escolhido por trás da intro */
            await new Promise(r => setTimeout(r, 120));
            if (cancelado) return;
            setFase('dissolvendo');

            if (!prefereMenosMovimento()) {
                /* espera o React aplicar a classe que apaga o texto e solta as bolhas */
                await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
                const fumaca = dissolverEmBolhas(canvasRef.current, tituloRef.current, { duracaoMax: 2000 });
                await new Promise(r => setTimeout(r, 850));
                if (cancelado) return;
                setFase('saindo');
                /* o título renasce no parallax enquanto a fumaça ainda sobe */
                await new Promise(r => setTimeout(r, 380));
                if (cancelado) return;
                setIntroConcluida(true);
                await fumaca;
            } else {
                setFase('saindo');
                setIntroConcluida(true);
            }

            await new Promise(r => setTimeout(r, 500));
            if (cancelado) return;
            setFase('fim');
            document.documentElement.classList.remove('intro-ativa');
        });

        return () => {
            cancelado = true;
            document.documentElement.classList.remove('intro-ativa');
        };
    }, [setIntroConcluida]);

    useEffect(() => {
        if (fase !== 'carregando') return;
        const pular = () => pularRef.current?.();
        window.addEventListener('keydown', pular);
        return () => window.removeEventListener('keydown', pular);
    }, [fase]);

    if (fase === 'fim') return null;

    const escolher = novo => {
        if (fase !== 'escolhendo') return;
        if (novo !== idioma || novo !== salvo) trocarIdioma(novo);
        escolhaRef.current?.();
    };

    return (
        <div
            className={`intro-carregamento intro-carregamento--${fase}`}
            role="status"
            aria-live="polite"
            aria-label={fase === 'escolhendo' ? 'Escolha o idioma / Choose your language' : tr('Carregando Ben 10 Beyond', 'Loading Ben 10 Beyond')}
            onClick={() => fase === 'carregando' && pularRef.current?.()}
        >
            <div className="intro-carregamento__espaco" style={{ backgroundImage: `url(${asset('/img/parallax/espaco.webp')})` }} />
            <div className="intro-carregamento__brilho" aria-hidden="true" />

            <h1 ref={tituloRef} className="intro-carregamento__titulo">
                BEN 10 BEYOND
            </h1>

            <div className="intro-carregamento__hud" aria-hidden={fase !== 'carregando'}>
                <div className="intro-carregamento__barra">
                    <span style={{ width: `${Math.max(6, progresso)}%` }} />
                </div>
                <div className="intro-carregamento__legenda">
                    <span>{progresso < 100 ? tr('SINCRONIZANDO O OMNIVERSO', 'SYNCING THE OMNIVERSE') : tr('DNA SINCRONIZADO', 'DNA SYNCED')}</span>
                    <span>{progresso}%</span>
                </div>
                <small>{tr('Clique ou pressione qualquer tecla para pular', 'Click or press any key to skip')}</small>
            </div>

            {(fase === 'escolhendo' || fase === 'dissolvendo') && (
                <div className="intro-carregamento__idioma">
                    <span className="intro-carregamento__idioma-titulo">
                        ESCOLHA O IDIOMA <i aria-hidden="true">//</i> CHOOSE YOUR LANGUAGE
                    </span>
                    <BandeirasIdioma atual={salvo} aoEscolher={escolher} autoFoco />
                </div>
            )}

            <canvas ref={canvasRef} className="intro-carregamento__bolhas" aria-hidden="true" />
        </div>
    );
}
