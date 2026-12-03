'use client';

import { useState } from 'react';
import { dividirParagrafos } from '@/lib/texto';
import { tr } from '@/lib/idioma';

/** Texto longo dividido em parágrafos. */
export default function Paragrafos({ texto, className }) {
    return dividirParagrafos(texto).map((p, i) => (
        <p key={i} className={className}>
            {p}
        </p>
    ));
}

/**
 * Mostra só o primeiro parágrafo (o resumo) e revela o resto ao passar o mouse,
 * ao focar com o teclado ou ao tocar (no celular o toque alterna).
 */
export function TextoExpansivel({ texto, className = '' }) {
    const [aberto, setAberto] = useState(false);
    const [resumo, ...resto] = dividirParagrafos(texto);
    if (!resto.length) return <p className={className}>{resumo}</p>;

    return (
        <div
            className={`texto-expansivel${aberto ? ' aberto' : ''} ${className}`}
            tabIndex={0}
            role="button"
            aria-expanded={aberto}
            onClick={() => setAberto(a => !a)}
            onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setAberto(a => !a);
                }
            }}
        >
            <p>{resumo}</p>
            <div className="texto-expansivel__resto">
                <div>
                    {resto.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                </div>
            </div>
            <span className="texto-expansivel__dica" aria-hidden="true">
                <span className="dica-mouse">{tr('+ PASSE O MOUSE PARA LER TUDO', '+ HOVER TO READ IT ALL')}</span>
                <span className="dica-toque">{aberto ? tr('− TOQUE PARA RECOLHER', '− TAP TO COLLAPSE') : tr('+ TOQUE PARA LER TUDO', '+ TAP TO READ IT ALL')}</span>
            </span>
        </div>
    );
}
