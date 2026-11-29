'use client';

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
                <span className="card-ficha-salva__hora">{ficha.origemLivro ? 'LIVRO OFICIAL' : `Criada às ${ficha.criadaEm || '--:--'}`}</span>
            </div>
            <h3>{ficha.heroName || 'Herói Sem Nome'}</h3>
            <p className="card-ficha-salva__meta">
                <strong>{ficha.especie || 'Espécie não definida'}</strong> ({ficha.planetaNatal || '—'}) • {ficha.arquetipo?.nome || 'Sem arquétipo'}
                <br />
                PAX Disponível: {ficha.paxDisponivel ?? 0} / {ficha.paxTotal ?? 30}
            </p>
            <div className="card-ficha-salva__rodape">
                <span>{ativa ? '● EDITANDO HERO RECORD' : 'CLIQUE PARA ABRIR'}</span>
                <span>PDF EDITÁVEL &gt;</span>
            </div>
        </article>
    );
}
