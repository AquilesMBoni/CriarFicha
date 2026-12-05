'use client';

import { forwardRef } from 'react';
import { tr } from '@/lib/idioma';

/**
 * Card de Conhecimento / Traço / Equipamento (clique ou Enter para escolher).
 * compacto (celular): vira uma linha da lista; tocar abre a caixa de informação,
 * e a escolha fica num botão dentro dela.
 */
const CardSelecionavel = forwardRef(function CardSelecionavel(
    { titulo, custo, gratis, tag, resumo, lista, selecionado, semPax, bloqueado, destaque, aoAlternar, compacto = false, aberto = false, aoAbrir },
    ref
) {
    const precoTexto = gratis ? tr('GRÁTIS', 'FREE') : `${custo} PAX`;

    if (compacto) {
        return (
            <article
                ref={ref}
                className={`card-jlu-selecionavel card-jlu--compacto${aberto ? ' aberto' : ''}${selecionado ? ' selecionado' : ''}${(semPax || bloqueado) && !selecionado ? ' sem-pax' : ''}${bloqueado ? ' bloqueado' : ''}${destaque ? ' card-equipamento-destaque' : ''}`}
            >
                <button type="button" className="card-jlu-linha" aria-expanded={aberto} onClick={aoAbrir}>
                    <span className="card-jlu-linha__marca" aria-hidden="true">
                        {selecionado ? '✓' : ''}
                    </span>
                    <h4>{titulo}</h4>
                    <span className={`custo-pax${gratis ? ' custo-pax--gratis' : ''}`}>{precoTexto}</span>
                    <span className="card-jlu-linha__seta" aria-hidden="true">
                        {aberto ? '▴' : '▾'}
                    </span>
                </button>
                {aberto && (
                    <div className="card-jlu-corpo">
                        {tag && <span className="tag-tipo-equip">{tag}</span>}
                        {resumo && <p className="card-jlu-resumo">{resumo}</p>}
                        {lista && (
                            <ul className="card-jlu-lista">
                                {lista.map(l => (
                                    <li key={l}>{l}</li>
                                ))}
                            </ul>
                        )}
                        <button type="button" className={`card-jlu-acao${selecionado ? ' selecionado' : ''}`} aria-pressed={selecionado} onClick={aoAlternar}>
                            {selecionado
                                ? tr('✓ NA FICHA • TOCAR PARA REMOVER', '✓ ON SHEET • TAP TO REMOVE')
                                : bloqueado
                                  ? bloqueado.toUpperCase()
                                  : semPax
                                    ? tr('PAX INSUFICIENTE', 'NOT ENOUGH PAX')
                                    : `${tr('+ ADICIONAR À FICHA', '+ ADD TO SHEET')} (${precoTexto})`}
                        </button>
                    </div>
                )}
            </article>
        );
    }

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
                <span className={`custo-pax${gratis ? ' custo-pax--gratis' : ''}`}>{precoTexto}</span>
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
