'use client';

export default function VoltarTopo() {
    return (
        <a
            className="voltar-topo"
            href="#"
            aria-label="Voltar ao topo"
            onClick={e => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
        >
            ↑
        </a>
    );
}
