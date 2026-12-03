'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useInterface } from '@/context/InterfaceContext';
import { useToast } from '@/context/ToastContext';
import { asset } from '@/lib/asset';
import { iniciarMenuOmnitrix } from '@/lib/efeitos/omnitrixMenu3d';
import { temaAtual } from '@/lib/tema';
import { PAGINAS, indicePagina } from './paginas';
import { tr } from '@/lib/idioma';

/* Linha do tempo da transição do modo secreto (ms) */
const SEGREDO = {
    centralizar: 750, // relógio voa até o centro antes do primeiro flash
    pulso: 720, // duração de cada um dos 3 flashes na cor atual
    pulsoFinal: 1500, // 4º flash, já na cor do tema novo
    trocaNoFinal: 360 // momento do 4º flash em que a tela está coberta e o tema troca
};

/**
 * Menu 3D do Omnitrix + flash verde de troca de página.
 * Fica no layout raiz, então o modelo 3D é carregado uma vez só
 * e continua vivo entre as páginas.
 * Também orquestra o modo secreto (Albedo): relógio no centro, 3 flashes
 * na cor atual e um 4º na cor nova, quando o tema é trocado.
 */
export default function OmnitrixMenu() {
    const router = useRouter();
    const pathname = usePathname();
    const { menuVisivel, modoAlbedo, setModoAlbedo } = useInterface();
    const { notificar } = useToast();

    const containerRef = useRef(null);
    const palcoRef = useRef(null);
    const hologramaRef = useRef(null);
    const cartaoRef = useRef(null);
    const fecharRef = useRef(null);
    const anteriorRef = useRef(null);
    const proximoRef = useRef(null);
    const motorRef = useRef(null);
    const navegandoRef = useRef(null);
    const albedoRef = useRef(modoAlbedo);
    const timersSegredo = useRef([]);
    albedoRef.current = modoAlbedo;

    /* 'oculto' → 'ativo' (cobrindo a tela) → 'saindo' (dissipando) */
    const [flash, setFlash] = useState('oculto');
    /* Pulso do modo secreto: { id, tema, final } — cada pulso remonta o elemento e reinicia a animação */
    const [pulso, setPulso] = useState(null);
    const [emSegredo, setEmSegredo] = useState(false);

    /* Sequência disparada pela combinação secreta (ver omnitrixMenu3d.js) */
    function executarSegredo() {
        const motor = motorRef.current;
        if (!motor) return;
        const temaVelho = albedoRef.current ? 'albedo' : 'normal';
        const temaNovo = albedoRef.current ? 'normal' : 'albedo';
        const timers = timersSegredo.current;
        const em = (ms, fn) => timers.push(setTimeout(fn, ms));

        setEmSegredo(true);
        motor.iniciarSegredo(temaNovo);

        let t = SEGREDO.centralizar;
        for (let i = 0; i < 3; i++) {
            em(t, () => {
                setPulso({ id: i, tema: temaVelho, final: false });
                motor.pulsar(3);
            });
            t += SEGREDO.pulso;
        }
        em(t, () => {
            setPulso({ id: 3, tema: temaNovo, final: true });
            motor.pulsar(4);
        });
        em(t + SEGREDO.trocaNoFinal, () => {
            setModoAlbedo(temaNovo === 'albedo');
            motor.trocarTema(temaNovo);
        });
        em(t + SEGREDO.pulsoFinal, () => {
            setPulso(null);
            motor.finalizarSegredo(() => setEmSegredo(false));
            notificar(temaNovo === 'albedo' ? tr('MODO ALBEDO ATIVADO', 'ALBEDO MODE ACTIVATED') : tr('OMNITRIX RESTAURADO', 'OMNITRIX RESTORED'), temaNovo === 'albedo' ? 'erro' : 'sucesso');
        });
    }
    const executarSegredoRef = useRef(executarSegredo);
    executarSegredoRef.current = executarSegredo;

    useEffect(() => {
        const motor = iniciarMenuOmnitrix({
            container: containerRef.current,
            palco: palcoRef.current,
            holograma: hologramaRef.current,
            cartao: cartaoRef.current,
            btnFechar: fecharRef.current,
            btnAnterior: anteriorRef.current,
            btnProximo: proximoRef.current,
            urlModelo: asset('/modelos_3d/omnitrix.glb'),
            urlModeloAlbedo: asset('/modelos_3d/omnitrix_albedo.glb'),
            temaInicial: temaAtual(),
            aoSegredo: () => executarSegredoRef.current(),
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
        const timers = timersSegredo.current;
        return () => {
            timers.forEach(clearTimeout);
            motor.destruir();
        };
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
            {pulso && (
                <div
                    key={pulso.id}
                    className={`omnitrix-flash pulso${pulso.final ? ' final' : ''}`}
                    data-tema={pulso.tema}
                    aria-hidden="true"
                />
            )}
            <header className={`header${emSegredo ? ' header-segredo' : ''}`}>
                <div
                    ref={containerRef}
                    className="omnitrix-menu"
                    role="navigation"
                    tabIndex={0}
                    aria-label={tr('Menu interativo 3D do Omnitrix — clique ou tecle Enter para abrir', 'Interactive 3D Omnitrix menu — click or press Enter to open')}
                >
                    <button ref={fecharRef} type="button" className="omnitrix-fechar" aria-label={tr('Fechar menu', 'Close menu')}>
                        ✕
                    </button>
                    <div ref={hologramaRef} className="omnitrix-holograma">
                        <div className="omnitrix-feixe" />
                        <div className="omnitrix-hud">
                            <button ref={anteriorRef} type="button" className="omnitrix-seta" aria-label={tr('Página anterior', 'Previous page')}>
                                ◀
                            </button>
                            <button ref={cartaoRef} type="button" className="omnitrix-card-link" />
                            <button ref={proximoRef} type="button" className="omnitrix-seta" aria-label={tr('Próxima página', 'Next page')}>
                                ▶
                            </button>
                        </div>
                        <span className="omnitrix-dica">{tr('Role ou use as setas • Clique para abrir', 'Scroll or use the arrows • Click to open')}</span>
                    </div>
                    {/* O motor 3D cria e, se preciso, recria o <canvas> aqui dentro */}
                    <div ref={palcoRef} className="omnitrix-palco" />
                </div>
            </header>
        </>
    );
}
