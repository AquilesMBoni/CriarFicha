'use client';

import { useEffect, useRef } from 'react';
import TituloBolhas from '@/components/ui/TituloBolhas';
import CartaSumo from '@/components/ui/CartaSumo';
import { useRevelarAoRolar } from '@/components/ui/useRevelarAoRolar';
import { animarSequencia, criarControladorCanvas, iniciarBolhasFundo } from '@/lib/efeitos/bolhas';

const CITACAO =
    '"Created the mega hit Ben 10, a three billion dollar boys\' action empire that has been called the most successful superhero launch of the past decade."';

export default function ManOfAction() {
    const secaoRef = useRef(null);
    const fundoRef = useRef(null);
    const canvasRef = useRef(null);
    const citacaoRef = useRef(null);
    const assinaturaRef = useRef(null);

    useEffect(() => iniciarBolhasFundo(fundoRef.current), []);

    useRevelarAoRolar(secaoRef, () => {
        const ctrl = criarControladorCanvas(secaoRef.current, canvasRef.current);
        /* Citação longa: onda rápida com bolhas menores; a assinatura vem logo depois */
        const a1 = animarSequencia(ctrl, citacaoRef.current.letras(), {
            atrasoInicial: 120,
            intervalo: 10,
            bolhasPorLetra: 6,
            passoBolha: 2,
            escalaBolha: 0.72
        });
        const a2 = animarSequencia(ctrl, assinaturaRef.current.letras(), {
            atrasoInicial: a1.duracao + 120,
            intervalo: 65,
            bolhasPorLetra: 14,
            escalaBolha: 0.95
        });
        return () => {
            a1.cancelar();
            a2.cancelar();
            ctrl.destruir();
        };
    });

    return (
        <section className="man_of_action" id="man-of-action" ref={secaoRef}>
            <canvas id="bolhas-fundo" ref={fundoRef} aria-hidden="true" />
            <canvas ref={canvasRef} className="canvas-bolhas-secao" aria-hidden="true" />

            {/* Carta de sumô à deriva no meio das bolhas */}
            <div className="man-carta-deriva">
                <CartaSumo id="bolhas-man-of-action" className="carta-sumo-escondida--bolhas" rotacao={22} />
            </div>

            <div className="man_conteudo">
                <TituloBolhas ref={citacaoRef} as="h2" texto={CITACAO} />
                <TituloBolhas ref={assinaturaRef} as="h3" texto="Man of Action" />
            </div>
        </section>
    );
}
