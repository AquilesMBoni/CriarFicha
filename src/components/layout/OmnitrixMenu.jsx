'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useInterface } from '@/context/InterfaceContext';
import { asset } from '@/lib/asset';
import { iniciarMenuOmnitrix } from '@/lib/efeitos/omnitrixMenu3d';
import { PAGINAS, indicePagina } from './paginas';

/**
 * Menu 3D do Omnitrix + flash verde de troca de página.
 * Fica no layout raiz, então o modelo 3D é carregado uma vez só
 * e continua vivo entre as páginas.
 */
export default function OmnitrixMenu() {
    const router = useRouter();
    const pathname = usePathname();
    const { menuVisivel } = useInterface();

    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const hologramaRef = useRef(null);
    const cartaoRef = useRef(null);
    const fecharRef = useRef(null);
    const anteriorRef = useRef(null);
    const proximoRef = useRef(null);
    const motorRef = useRef(null);
    const navegandoRef = useRef(null);

    /* 'oculto' → 'ativo' (cobrindo a tela) → 'saindo' (dissipando) */
    const [flash, setFlash] = useState('oculto');

    useEffect(() => {
        const motor = iniciarMenuOmnitrix({
            container: containerRef.current,
            canvas: canvasRef.current,
            holograma: hologramaRef.current,
            cartao: cartaoRef.current,
            btnFechar: fecharRef.current,
            btnAnterior: anteriorRef.current,
            btnProximo: proximoRef.current,
            urlModelo: asset('/modelos_3d/omnitrix.glb'),
            paginas: PAGINAS,
            indiceInicial: Math.max(0, indicePagina(window.location.pathname.replace(process.env.NEXT_PUBLIC_BASE_PATH || '', ''))),
            aoNavegar(destino, resetar) {
                setFlash('ativo');
                setTimeout(() => {
                    resetar();
                    if (indicePagina(destino.href) === indicePagina(navegandoRef.current?.atual)) {
                        setFlash('saindo');
                        return;
                    }
                    navegandoRef.current = { ...navegandoRef.current, pendente: true };
                    router.push(destino.href);
                }, 320);
            }
        });
        motorRef.current = motor;
        return () => motor.destruir();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* Nova página montada: dissipa o flash e alinha o Rotator */
    useEffect(() => {
        const pendente = navegandoRef.current?.pendente;
        navegandoRef.current = { atual: pathname, pendente: false };
        motorRef.current?.sincronizarPagina(indicePagina(pathname));
        if (pendente) {
            window.scrollTo(0, 0);
            const t = setTimeout(() => setFlash('saindo'), 180);
            return () => clearTimeout(t);
        }
    }, [pathname]);

    useEffect(() => {
        if (flash !== 'saindo') return;
        const t = setTimeout(() => setFlash('oculto'), 600);
        return () => clearTimeout(t);
    }, [flash]);

    useEffect(() => {
        motorRef.current?.definirVisivel(menuVisivel);
    }, [menuVisivel]);

    return (
        <>
            <div
                className={`omnitrix-flash${flash === 'ativo' ? ' ativo' : ''}${flash === 'saindo' ? ' saindo' : ''}`}
                aria-hidden="true"
            />
            <header className="header">
                <div
                    ref={containerRef}
                    className="omnitrix-menu"
                    role="navigation"
                    tabIndex={0}
                    aria-label="Menu interativo 3D do Omnitrix — clique ou tecle Enter para abrir"
                >
                    <button ref={fecharRef} type="button" className="omnitrix-fechar" aria-label="Fechar menu">
                        ✕
                    </button>
                    <div ref={hologramaRef} className="omnitrix-holograma">
                        <div className="omnitrix-feixe" />
                        <div className="omnitrix-hud">
                            <button ref={anteriorRef} type="button" className="omnitrix-seta" aria-label="Página anterior">
                                ◀
                            </button>
                            <button ref={cartaoRef} type="button" className="omnitrix-card-link" />
                            <button ref={proximoRef} type="button" className="omnitrix-seta" aria-label="Próxima página">
                                ▶
                            </button>
                        </div>
                        <span className="omnitrix-dica">Role ou use as setas • Clique para abrir</span>
                    </div>
                    <canvas ref={canvasRef} />
                </div>
            </header>
        </>
    );
}
