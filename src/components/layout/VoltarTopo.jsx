'use client';

import { tr } from '@/lib/idioma';
export default function VoltarTopo() {
    return (
        <a
            className="voltar-topo"
            href="#"
            aria-label={tr('Voltar ao topo', 'Back to top')}
            onClick={e => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
        >
            ↑
        </a>
    );
}
