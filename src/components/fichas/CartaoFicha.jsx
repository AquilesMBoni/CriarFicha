'use client';

import { tr } from '@/lib/idioma';
/** Card de uma ficha salva na sessão. */
export default function CartaoFicha({ ficha, ativa, aoSelecionar }) {
    return (
        <article
            className={`card-ficha-salva${ativa ? ' ativa' : ''}`}
            tabIndex={0}
            role="button"
            aria-pressed={ativa}
            onClick={aoSelecionar}
            onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    aoSelecionar();
                }
            }}
        >
            <div className="card-ficha-salva__topo">
                <span className="card-ficha-salva__tier">TIER {ficha.tier || 'D'}</span>
                <span className="card-ficha-salva__hora">{ficha.origemLivro ? tr('LIVRO OFICIAL', 'OFFICIAL BOOK') : tr(`Criada às ${ficha.criadaEm || '--:--'}`, `Created at ${ficha.criadaEm || '--:--'}`)}</span>
            </div>
            <h3>{ficha.heroName || tr('Herói Sem Nome', 'Unnamed Hero')}</h3>
            <p className="card-ficha-salva__meta">
                <strong>{ficha.especie || tr('Espécie não definida', 'Species not set')}</strong> ({ficha.planetaNatal || '—'}) • {ficha.arquetipo?.nome || tr('Sem arquétipo', 'No archetype')}
                <br />
                {tr('PAX Disponível', 'PAX Available')}: {ficha.paxDisponivel ?? 0} / {ficha.paxTotal ?? 30}
            </p>
            <div className="card-ficha-salva__rodape">
                <span>{ativa ? tr('● EDITANDO HERO RECORD', '● EDITING HERO RECORD') : tr('CLIQUE PARA ABRIR', 'CLICK TO OPEN')}</span>
                <span>{tr('PDF EDITÁVEL >', 'EDITABLE PDF >')}</span>
            </div>
        </article>
    );
}
