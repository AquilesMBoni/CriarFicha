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

/** Arburia foi destruído: no lugar do planeta aparece a carta de sumô dourada (arraste para girar). */
function CartaSumoGiratoria({ planeta, aoCarregar }) {
    const [giro, setGiro] = useState({ x: 0, y: 0 });
    const [arrastando, setArrastando] = useState(false);
    const inicio = useRef(null);

    useEffect(() => {
        aoCarregar?.();
    }, [aoCarregar]);

    return (
        <div
            className={`planeta-carta-sumo${arrastando ? ' arrastando' : ''}`}
            onPointerDown={e => {
                e.currentTarget.setPointerCapture(e.pointerId);
                inicio.current = { px: e.clientX, py: e.clientY, ...giro };
                setArrastando(true);
            }}
            onPointerMove={e => {
                if (!inicio.current) return;
                const i = inicio.current;
                setGiro({
                    y: i.y + (e.clientX - i.px) * 0.6,
                    x: Math.max(-35, Math.min(35, i.x - (e.clientY - i.py) * 0.3))
                });
            }}
            onPointerUp={() => {
                inicio.current = null;
                setArrastando(false);
                /* Volta de frente pelo caminho mais curto */
                setGiro(g => ({ x: 0, y: Math.round(g.y / 360) * 360 }));
            }}
            onPointerCancel={() => {
                inicio.current = null;
                setArrastando(false);
                setGiro({ x: 0, y: 0 });
            }}
        >
            <img
                src={asset(planeta.imagemPlaneta)}
                alt={`Carta de sumô dourada no lugar de ${planeta.planeta}`}
                draggable={false}
                style={{ transform: `rotateX(${giro.x}deg) rotateY(${giro.y}deg)` }}
            />
        </div>
    );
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
        if (planeta.cartaSumo) return;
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

    if (planeta.cartaSumo) {
        return (
            <div className="planeta-3d-palco planeta-carta-palco" aria-label={`${planeta.planeta}: carta de sumô dourada`}>
                <CartaSumoGiratoria planeta={planeta} aoCarregar={aoCarregar} />
                <span className="planeta-glb-badge">ARRASTE PARA GIRAR</span>
            </div>
        );
    }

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
