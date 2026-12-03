'use client';

import { forwardRef } from 'react';
import { tr } from '@/lib/idioma';

/** Card de Conhecimento / Traço / Equipamento (clique ou Enter para escolher). */
const CardSelecionavel = forwardRef(function CardSelecionavel(
    { titulo, custo, gratis, tag, resumo, lista, selecionado, semPax, bloqueado, destaque, aoAlternar },
    ref
) {
    return (
        <article
            ref={ref}
            className={`card-jlu-selecionavel${selecionado ? ' selecionado' : ''}${(semPax || bloqueado) && !selecionado ? ' sem-pax' : ''}${bloqueado ? ' bloqueado' : ''}${destaque ? ' card-equipamento-destaque' : ''}`}
            tabIndex={0}
            role="checkbox"
            aria-checked={selecionado}
            aria-disabled={Boolean(bloqueado) || undefined}
            title={bloqueado || undefined}
            onClick={aoAlternar}
            onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    aoAlternar();
                }
            }}
        >
            <div className="card-jlu-topo">
                <h4>{titulo}</h4>
                <span className={`custo-pax${gratis ? ' custo-pax--gratis' : ''}`}>{gratis ? tr('GRÁTIS', 'FREE') : `${custo} PAX`}</span>
            </div>
            {tag && <span className="tag-tipo-equip">{tag}</span>}
            {resumo && <p className="card-jlu-resumo">{resumo}</p>}
            {lista && (
                <ul className="card-jlu-lista">
                    {lista.map(l => (
                        <li key={l}>{l}</li>
                    ))}
                </ul>
            )}
            <span className="card-jlu-estado" aria-hidden="true">
                {selecionado ? tr('✓ NA FICHA', '✓ ON SHEET') : bloqueado ? bloqueado.toUpperCase() : semPax ? tr('PAX INSUFICIENTE', 'NOT ENOUGH PAX') : tr('+ ADICIONAR', '+ ADD')}
            </span>
        </article>
    );
});

export default CardSelecionavel;
