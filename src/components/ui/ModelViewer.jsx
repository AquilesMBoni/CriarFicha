'use client';

import { useEffect, useRef } from 'react';
import { asset } from '@/lib/asset';

let carregamento = null;
/** Carrega o web component <model-viewer> só no navegador (uma vez). */
export function carregarModelViewer() {
    if (!carregamento) carregamento = import('@google/model-viewer');
    return carregamento;
}

/**
 * Wrapper do <model-viewer> do Google.
 * onCarregado é chamado no load ou no erro (para não travar telas de carregamento).
 */
export default function ModelViewer({ src, alt, autoRotate = true, rotacao, onCarregado, onErro, className, ...resto }) {
    const ref = useRef(null);

    useEffect(() => {
        carregarModelViewer();
    }, []);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ok = () => onCarregado?.();
        const erro = () => {
            onErro?.();
            onCarregado?.();
        };
        el.addEventListener('load', ok);
        el.addEventListener('error', erro);
        return () => {
            el.removeEventListener('load', ok);
            el.removeEventListener('error', erro);
        };
    }, [onCarregado, onErro, src]);

    return (
        <model-viewer
            ref={ref}
            class={className}
            src={asset(src)}
            alt={alt}
            camera-controls=""
            {...(autoRotate ? { 'auto-rotate': '', 'auto-rotate-delay': '0' } : {})}
            {...(rotacao ? { 'rotation-per-second': rotacao } : {})}
            shadow-intensity="1"
            {...resto}
        />
    );
}
