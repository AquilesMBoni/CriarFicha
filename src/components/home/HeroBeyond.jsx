'use client';

import Link from 'next/link';
import { useRef } from 'react';
import ModelViewer from '@/components/ui/ModelViewer';
import TituloBolhas from '@/components/ui/TituloBolhas';
import { useRevelarAoRolar } from '@/components/ui/useRevelarAoRolar';
import { animarSequencia, criarControladorCanvas } from '@/lib/efeitos/bolhas';

export default function HeroBeyond() {
    const secaoRef = useRef(null);
    const canvasRef = useRef(null);
    const tituloRef = useRef(null);

    useRevelarAoRolar(secaoRef, () => {
        const ctrl = criarControladorCanvas(secaoRef.current, canvasRef.current);
        const anim = animarSequencia(ctrl, tituloRef.current.letras(), {
            atrasoInicial: 140,
            intervalo: 75,
            bolhasPorLetra: 15,
            escalaBolha: 1.05
        });
        return () => {
            anim.cancelar();
            ctrl.destruir();
        };
    });

    return (
        <section className="hero-beyond" id="hero-beyond" ref={secaoRef}>
            <canvas ref={canvasRef} className="canvas-bolhas-secao" aria-hidden="true" />

            <div className="hero-beyond__conteudo">
                <TituloBolhas ref={tituloRef} as="h1" texto="Sua Lenda" />

                <p className="hero-beyond__descricao">
                    O RPG oficial de Ben 10 é um jogo de mesa de fantasia científica criado pela{' '}
                    <a href="https://d20culture.com.br/#d20-midia" target="_blank" rel="noopener noreferrer">
                        D20 Culture
                    </a>{' '}
                    em parceria com a{' '}
                    <a href="https://wbdforbrands.com.br/portfolio/" target="_blank" rel="noopener noreferrer">
                        Warner Bros. Discovery
                    </a>
                    . Crie seu personagem, descubra seus poderes e construa sua própria aventura.
                </p>

                <Link className="botao-criar" href="/criar-fichas/">
                    Crie sua ficha
                    <span>↗</span>
                </Link>
            </div>

            <div className="hero-beyond__modelo">
                <ModelViewer
                    src="/modelos_3d/GameCase2.glb"
                    alt="Case de jogo Ben 10 Beyond em 3D"
                    rotacao="18deg"
                    exposure="1"
                    environment-image="neutral"
                    interaction-prompt="auto"
                    loading="lazy"
                />
                <span className="modelo-legenda">INTERAJA COM O MODELO</span>
            </div>
        </section>
    );
}
