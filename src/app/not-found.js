import Link from 'next/link';

export default function NaoEncontrado() {
    return (
        <main className="criar-main">
            <div className="criar-cabecalho">
                <h1>Sinal perdido</h1>
                <p>ESTA PÁGINA NÃO EXISTE NESTE SETOR DO OMNIVERSO</p>
                <Link href="/" className="botao-criar" style={{ marginInline: 'auto' }}>
                    Voltar para a Home <span>↗</span>
                </Link>
            </div>
        </main>
    );
}
