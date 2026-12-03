'use client';

import Link from 'next/link';
import { tr } from '@/lib/idioma';

export default function NaoEncontrado() {
    return (
        <main className="criar-main">
            <div className="criar-cabecalho">
                <h1>{tr('Sinal perdido', 'Signal lost')}</h1>
                <p>{tr('ESTA PÁGINA NÃO EXISTE NESTE SETOR DO OMNIVERSO', "THIS PAGE DOESN'T EXIST IN THIS SECTOR OF THE OMNIVERSE")}</p>
                <Link href="/" className="botao-criar" style={{ marginInline: 'auto' }}>
                    {tr('Voltar para a Home', 'Back to Home')} <span>↗</span>
                </Link>
            </div>
        </main>
    );
}
