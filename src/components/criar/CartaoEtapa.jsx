'use client';

import { forwardRef } from 'react';
import { tr } from '@/lib/idioma';

/** Cartão HUD de um módulo no hub, com inclinação 3D seguindo o mouse. */
const CartaoEtapa = forwardRef(function CartaoEtapa({ modulo, badge, concluido, bloqueado, aoAbrir, aoHover }, ref) {
    const inclinar = e => {
        if (bloqueado) return;
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
        el.style.setProperty('--my', `${(y / rect.height) * 100}%`);
        el.style.transform = `rotateX(${(-(y / rect.height - 0.5) * 22).toFixed(2)}deg) rotateY(${((x / rect.width - 0.5) * 22).toFixed(2)}deg) scale(1.04)`;
    };

    const resetar = e => {
        e.currentTarget.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        aoHover(null);
    };

    return (
        <article
            ref={ref}
            className={`cartao-etapa${concluido ? ' cartao-etapa--concluido' : ''}`}
            data-etapa={modulo.id}
            tabIndex={0}
            role="button"
            aria-label={`${modulo.titulo}${concluido ? ' (concluído)' : ''}`}
            onMouseEnter={e => aoHover(e.currentTarget)}
            onMouseMove={inclinar}
            onMouseLeave={resetar}
            onClick={e => aoAbrir(modulo.id, e.currentTarget)}
            onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    aoAbrir(modulo.id, e.currentTarget);
                }
            }}
        >
            <div className="cartao-etapa__brilho" />
            <span className="cartao-hud-marcas cartao-hud-marcas--topo" aria-hidden="true" />
            <span className="cartao-hud-marcas cartao-hud-marcas--base" aria-hidden="true" />

            <div className="cartao-etapa__conteudo">
                <span className="cartao-etapa__numero">
                    {modulo.numero}
                    {concluido && <span className="cartao-etapa__check"> ✓ {tr('CONCLUÍDO', 'DONE')}</span>}
                </span>
                <div className="cartao-etapa__icone">{modulo.icone}</div>
                <h2>{modulo.titulo}</h2>
                <p>{modulo.descricao}</p>
                {badge && <span className="cartao-badge-salvo">{badge}</span>}
                <span className="cartao-etapa__acao">{concluido ? tr('REVISAR >', 'REVIEW >') : tr('CLIQUE PARA INICIAR >', 'CLICK TO START >')}</span>
            </div>
        </article>
    );
});

export default CartaoEtapa;
