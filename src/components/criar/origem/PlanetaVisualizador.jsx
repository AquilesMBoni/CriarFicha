'use client';

import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/asset';
import { iniciarPlaneta3d } from '@/lib/efeitos/planeta3d';

/* Resolve os caminhos de /public com o basePath do GitHub Pages */
function resolverCaminhos(cena) {
    return {
        ...cena,
        glb: cena.glb && asset(cena.glb),
        textura: cena.textura && asset(cena.textura),
        nuvens: cena.nuvens && { ...cena.nuvens, textura: asset(cena.nuvens.textura) }
    };
}

/**
 * Planeta em 3D com efeitos (nuvens, neve, fogo, tempestade...).
 * Se o WebGL falhar, mostra a esfera CSS provisória.
 */
export default function PlanetaVisualizador({ planeta, aoCarregar }) {
    const palcoRef = useRef(null);
    const [falhou, setFalhou] = useState(false);

    useEffect(() => {
        setFalhou(false);
        if (!planeta.cena3d || !palcoRef.current) {
            aoCarregar?.();
            return;
        }
        try {
            return iniciarPlaneta3d(palcoRef.current, resolverCaminhos(planeta.cena3d), aoCarregar);
        } catch {
            setFalhou(true);
            aoCarregar?.();
        }
    }, [planeta, aoCarregar]);

    return (
        <div className="planeta-3d-palco" ref={palcoRef} aria-label={`Visualização 3D de ${planeta.planeta}`}>
            {falhou || !planeta.cena3d ? (
                <div
                    className={`planeta-esfera-provisoria planeta-esfera-provisoria--${planeta.classeEsfera || 'terra'}`}
                    style={{ '--planeta-cor': planeta.cor }}
                    aria-label={`Representação visual de ${planeta.planeta}`}
                />
            ) : (
                <span className="planeta-glb-badge">ARRASTE PARA GIRAR</span>
            )}
        </div>
    );
}
