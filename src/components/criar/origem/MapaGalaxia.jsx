'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { planetasVisiveis } from '@/data/planetas';
import { useCartasSumo } from '@/context/CartasSumoContext';
import CartaSumo from '@/components/ui/CartaSumo';
import { asset } from '@/lib/asset';
import { iniciarGalaxia } from '@/lib/efeitos/galaxia';
import { tr } from '@/lib/idioma';

const coordPadrao = () => tr('SETOR GALÁCTICO // SELECIONE UM PLANETA', 'GALACTIC SECTOR // SELECT A PLANET');

/* Carta de sumô perdida no espaço, na borda da galáxia (mesmas coordenadas dos planetas) */
const POSICAO_CARTA = { x: 0.965, y: 0.07 };

/** TELA 1 — mapa galáctico com os marcadores dos planetas do QuickStart. */
export default function MapaGalaxia({ planetaSelecionado, aoEscolher }) {
    const telaRef = useRef(null);
    const canvasRef = useRef(null);
    const marcadoresRef = useRef({});
    const cartaRef = useRef(null);
    const motorRef = useRef(null);
    const projetarRef = useRef(null);
    const visiveisRef = useRef([]);
    const [coord, setCoord] = useState(coordPadrao);
    const { arburiaDesbloqueado } = useCartasSumo();

    const planetas = planetasVisiveis(arburiaDesbloqueado);
    const secretos = planetas.filter(p => p.secreto).length;
    visiveisRef.current = planetas;

    /* Reposiciona marcadores e a carta perdida com a última projeção da câmera */
    const posicionar = () => {
        const projetar = projetarRef.current;
        if (!projetar) return;
        visiveisRef.current.forEach(p => {
            const el = marcadoresRef.current[p.id];
            if (!el) return;
            const pos = projetar(p.x, p.y);
            el.style.left = `${pos.x}px`;
            el.style.top = `${pos.y}px`;
        });
        if (cartaRef.current) {
            const pos = projetar(POSICAO_CARTA.x, POSICAO_CARTA.y);
            cartaRef.current.style.left = `${pos.x}px`;
            cartaRef.current.style.top = `${pos.y}px`;
        }
    };
    const posicionarRef = useRef(posicionar);
    posicionarRef.current = posicionar;

    useEffect(() => {
        const motor = iniciarGalaxia({
            tela: telaRef.current,
            canvas: canvasRef.current,
            aoMoverCamera(projetar) {
                projetarRef.current = projetar;
                posicionarRef.current();
            }
        });
        motorRef.current = motor;
        return () => motor.destruir();
    }, []);

    /* Arburia pode surgir com o mapa aberto (última carta achada aqui): posiciona na hora */
    useLayoutEffect(() => {
        posicionarRef.current();
    }, [arburiaDesbloqueado]);

    return (
        <section className="galaxia-tela" ref={telaRef} aria-label={tr('Mapa galáctico interativo', 'Interactive galaxy map')}>
            <canvas id="canvas-galaxia" ref={canvasRef} aria-hidden="true" />

            <div className="galaxia-hud-topo">
                <span className="galaxia-coord" aria-live="polite">
                    {coord}
                </span>
                <p>{tr('Arraste para explorar, use a roda do mouse para aproximar e selecione um mundo para iniciar o salto hiperespacial.', 'Drag to explore, use the mouse wheel to zoom, and select a world to start the hyperspace jump.')}</p>
            </div>

            <div className="galaxia-planetas-layer" aria-label={tr('Sistemas planetários detectados', 'Detected planetary systems')}>
                <div className="galaxia-carta-perdida" ref={cartaRef}>
                    <CartaSumo id="galaxia" className="carta-sumo-escondida--galaxia" rotacao={-20} />
                </div>

                {planetas.map(p => {
                    const escanear = () => setCoord(`${tr('ESCANEANDO', 'SCANNING')} // ${p.codigo} // ${p.especieCurta}`);
                    return (
                        <button
                            key={p.id}
                            ref={el => (marcadoresRef.current[p.id] = el)}
                            type="button"
                            className={`planeta-marcador${planetaSelecionado === p.id ? ' selecionado' : ''}${p.novo ? ' planeta-marcador--novo' : ''}`}
                            style={{ '--planeta-cor': p.cor }}
                            aria-pressed={planetaSelecionado === p.id}
                            aria-label={`${tr('Abrir dossiê', 'Open dossier')}: ${p.planeta} — ${p.especie}`}
                            onPointerEnter={escanear}
                            onFocus={escanear}
                            onPointerLeave={() => setCoord(coordPadrao())}
                            onBlur={() => setCoord(coordPadrao())}
                            onClick={e => {
                                e.stopPropagation();
                                setCoord(`${tr('SALTO HIPERESPACIAL', 'HYPERSPACE JUMP')} // ${p.codigo}`);
                                aoEscolher(p);
                            }}
                        >
                            <span
                                className={`planeta-marcador__orbe planeta-marcador__orbe--imagem${p.cartaSumo ? ' planeta-marcador__orbe--carta' : ''}`}
                                aria-hidden="true"
                            >
                                <img src={asset(p.imagemPlaneta)} alt="" draggable={false} />
                            </span>
                            <span className="planeta-marcador__etiqueta">
                                <strong>
                                    {p.planeta}
                                    {p.novo && <em className="planeta-marcador__novo">{tr('NOVO', 'NEW')}</em>}
                                    {p.secreto && <em className="planeta-marcador__secreto">{tr('SECRETO', 'SECRET')}</em>}
                                </strong>
                                <small>{p.codigo}</small>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="galaxia-hud-rodape">
                <span>
                    {tr('SISTEMAS DETECTADOS', 'SYSTEMS DETECTED')}: {String(planetas.length - secretos).padStart(2, '0')} {tr('MUNDOS DO QUICKSTART', 'QUICKSTART WORLDS')}
                    {secretos > 0 && ` + ${String(secretos).padStart(2, '0')} ${tr('SECRETO', 'SECRET')}`}
                </span>
                <div className="galaxia-controles" aria-label={tr('Controles do mapa', 'Map controls')}>
                    <button type="button" className="galaxia-btn-reset galaxia-btn-zoom" aria-label={tr('Diminuir zoom', 'Zoom out')} onClick={() => motorRef.current?.zoomMenos()}>
                        −
                    </button>
                    <button type="button" className="galaxia-btn-reset galaxia-btn-zoom" aria-label={tr('Aumentar zoom', 'Zoom in')} onClick={() => motorRef.current?.zoomMais()}>
                        +
                    </button>
                    <button type="button" className="galaxia-btn-reset" onClick={() => motorRef.current?.centralizar()}>
                        {tr('CENTRALIZAR ÓRBITA', 'CENTER ORBIT')}
                    </button>
                </div>
            </div>
        </section>
    );
}
