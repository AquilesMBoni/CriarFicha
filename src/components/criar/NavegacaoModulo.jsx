'use client';

import { MODULOS, obterModulo } from './modulos';
import { tr } from '@/lib/idioma';

/** Botões "anterior / próximo" no rodapé de cada módulo. */
export default function NavegacaoModulo({ atual, aoTrocar, children }) {
    const idx = MODULOS.findIndex(m => m.id === atual);
    const anterior = MODULOS[idx - 1];
    const proximo = MODULOS[idx + 1];

    return (
        <div className="navegacao-modulo">
            {anterior ? (
                <button type="button" className="botao-hud-secundario" onClick={() => aoTrocar(anterior.id)}>
                    ← {obterModulo(anterior.id).titulo}
                </button>
            ) : (
                <span />
            )}
            {children}
            {proximo ? (
                <button type="button" className="tier-botao-selecionar navegacao-modulo__proximo" style={{ '--tier-cor': 'var(--verde-claro)' }} onClick={() => aoTrocar(proximo.id)}>
                    {tr('PRÓXIMO', 'NEXT')}: {obterModulo(proximo.id).titulo.toUpperCase()} →
                </button>
            ) : (
                <span />
            )}
        </div>
    );
}
