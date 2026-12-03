'use client';

/* Bandeiras desenhadas em SVG (sem imagens externas) */
function BandeiraBrasil() {
    return (
        <svg viewBox="0 0 70 49" aria-hidden="true" className="bandeira-svg">
            <rect width="70" height="49" fill="#009b3a" />
            <polygon points="35,5 65,24.5 35,44 5,24.5" fill="#fedf00" />
            <circle cx="35" cy="24.5" r="10.6" fill="#002776" />
            <path d="M24.7 22.4 C31 20.6 39.6 21.4 45.2 26" stroke="#fff" strokeWidth="1.7" fill="none" />
        </svg>
    );
}

function BandeiraEua() {
    const listras = Array.from({ length: 13 }, (_, i) => (
        <rect key={i} y={(i * 49) / 13} width="70" height={49 / 13} fill={i % 2 === 0 ? '#b22234' : '#fff'} />
    ));
    const estrelas = [];
    for (let l = 0; l < 5; l++) {
        for (let c = 0; c < 6; c++) estrelas.push(<circle key={`${l}-${c}`} cx={2.6 + c * 4.9} cy={2.5 + l * 5.2} r="0.95" fill="#fff" />);
    }
    return (
        <svg viewBox="0 0 70 49" aria-hidden="true" className="bandeira-svg">
            {listras}
            <rect width="30" height={(49 / 13) * 7} fill="#3c3b6e" />
            {estrelas}
        </svg>
    );
}

const OPCOES = [
    { id: 'pt', Bandeira: BandeiraBrasil, nome: 'PORTUGUÊS', sub: 'Brasil' },
    { id: 'en', Bandeira: BandeiraEua, nome: 'ENGLISH', sub: 'United States' }
];

/**
 * Duas bandeiras lado a lado para escolher o idioma do site.
 * Usado na tela de abertura e na página Sobre.
 */
export default function BandeirasIdioma({ atual, aoEscolher, className = '', autoFoco = false }) {
    return (
        <div className={`bandeiras-idioma ${className}`} role="radiogroup" aria-label="Idioma do site / Site language">
            {OPCOES.map(({ id, Bandeira, nome, sub }, i) => (
                <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={atual === id}
                    lang={id === 'en' ? 'en' : 'pt-BR'}
                    className={`bandeira-opcao${atual === id ? ' ativa' : ''}`}
                    onClick={e => {
                        e.stopPropagation();
                        aoEscolher(id);
                    }}
                    autoFocus={autoFoco && (atual ? atual === id : i === 0)}
                >
                    <span className="bandeira-opcao__moldura">
                        <Bandeira />
                    </span>
                    <strong>{nome}</strong>
                    <small>{sub}</small>
                </button>
            ))}
        </div>
    );
}
