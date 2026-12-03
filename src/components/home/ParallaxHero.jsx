'use client';

import { useEffect, useRef } from 'react';
import { useInterface } from '@/context/InterfaceContext';
import TituloBolhas from '@/components/ui/TituloBolhas';
import CartaSumo from '@/components/ui/CartaSumo';
import { asset } from '@/lib/asset';
import { animarSequencia, criarControladorCanvas } from '@/lib/efeitos/bolhas';
import { prefereMenosMovimento } from '@/lib/movimento';
import { tr } from '@/lib/idioma';

/**
 * HERO PARALLAX — 5 camadas que se movem em velocidades diferentes na rolagem.
 * O título "BEN 10 BEYOND" materializa com bolhas logo depois que a tela de
 * carregamento se desfaz (continuidade com a intro).
 */
export default function ParallaxHero() {
    const { introConcluida } = useInterface();
    const secaoRef = useRef(null);
    const espacoRef = useRef(null);
    const cartaCeuRef = useRef(null);
    const horizonteRef = useRef(null);
    const tituloRef = useRef(null);
    const naveRef = useRef(null);
    const chaoRef = useRef(null);
    const canvasRef = useRef(null);

    /* Parallax na rolagem */
    useEffect(() => {
        if (prefereMenosMovimento()) return;
        let agendado = false;

        const atualizar = () => {
            agendado = false;
            const y = window.scrollY;
            const altura = secaoRef.current?.offsetHeight || window.innerHeight;
            if (y > altura * 1.2) return;

            const titulo = tituloRef.current?.elemento();
            espacoRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
            cartaCeuRef.current.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
            horizonteRef.current.style.transform = `translate3d(-50%, ${y * 0.36}px, 0)`;
            if (titulo) titulo.style.transform = `translate3d(-50%, ${y * 0.78}px, 0)`;
            const escala = Math.max(0.78, 1 - y * 0.00028);
            naveRef.current.style.transform = `translate3d(${-y * 0.52}px, ${-y * 0.48}px, 0) scale(${escala})`;
            chaoRef.current.style.transform = `translate3d(-50%, ${y * 0.08}px, 0)`;
        };
        const pedir = () => {
            if (!agendado) {
                agendado = true;
                requestAnimationFrame(atualizar);
            }
        };

        window.addEventListener('scroll', pedir, { passive: true });
        window.addEventListener('resize', pedir);
        atualizar();
        return () => {
            window.removeEventListener('scroll', pedir);
            window.removeEventListener('resize', pedir);
        };
    }, []);

    /* Materialização do título após a intro */
    useEffect(() => {
        if (!introConcluida) return;
        const ctrl = criarControladorCanvas(secaoRef.current, canvasRef.current);
        const anim = animarSequencia(ctrl, tituloRef.current.letras(), {
            atrasoInicial: 120,
            intervalo: 80,
            bolhasPorLetra: 16,
            escalaBolha: 1
        });
        return () => {
            anim.cancelar();
            ctrl.destruir();
        };
    }, [introConcluida]);

    return (
        <section className="parallax-hero" id="parallax-hero" ref={secaoRef} aria-label={tr('Abertura Ben 10 Beyond', 'Ben 10 Beyond opening')}>
            <img ref={espacoRef} src={asset('/img/parallax/espaco.webp')} alt="" className="parallax-camada parallax-espaco" aria-hidden="true" />
            {/* Carta de sumô escondida entre as estrelas (acompanha a camada do espaço) */}
            <div ref={cartaCeuRef} className="parallax-carta-ceu">
                <CartaSumo id="ceu-parallax" className="carta-sumo-escondida--ceu" rotacao={-14} />
            </div>
            <img ref={horizonteRef} src={asset('/img/parallax/horizonte_base.webp')} alt="" className="parallax-camada parallax-horizonte" aria-hidden="true" />

            <TituloBolhas ref={tituloRef} as="h2" id="parallax-titulo" className="parallax-titulo" texto="BEN 10 BEYOND" />
            <canvas ref={canvasRef} className="parallax-bolhas-titulo" aria-hidden="true" />

            <img ref={naveRef} src={asset('/img/parallax/nave.webp')} alt={tr('Nave espacial decolando da base', 'Spaceship taking off from the base')} className="parallax-camada parallax-nave" />
            <img ref={chaoRef} src={asset('/img/parallax/chao_base.webp')} alt="" className="parallax-camada parallax-chao" aria-hidden="true" />

            <div className="parallax-hero__indicacao">
                <span>{tr('ROLE PARA EXPLORAR', 'SCROLL TO EXPLORE')}</span>
                <span className="parallax-hero__seta">↓</span>
            </div>
        </section>
    );
}
