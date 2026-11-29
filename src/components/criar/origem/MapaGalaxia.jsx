'use client';

import { useEffect, useRef, useState } from 'react';
import { PLANETAS } from '@/data/planetas';
import { asset } from '@/lib/asset';
import { iniciarGalaxia } from '@/lib/efeitos/galaxia';

const COORD_PADRAO = 'SETOR GALÁCTICO // SELECIONE UM PLANETA';

/** TELA 1 — mapa galáctico com os marcadores dos planetas do QuickStart. */
export default function MapaGalaxia({ planetaSelecionado, aoEscolher }) {
    const telaRef = useRef(null);
    const canvasRef = useRef(null);
    const marcadoresRef = useRef({});
    const motorRef = useRef(null);
    const [coord, setCoord] = useState(COORD_PADRAO);

    useEffect(() => {
        const motor = iniciarGalaxia({
            tela: telaRef.current,
            canvas: canvasRef.current,
            aoMoverCamera(projetar) {
                PLANETAS.forEach(p => {
                    const el = marcadoresRef.current[p.id];
                    if (!el) return;
                    const pos = projetar(p.x, p.y);
                    el.style.left = `${pos.x}px`;
                    el.style.top = `${pos.y}px`;
                });
            }
        });
        motorRef.current = motor;
        return () => motor.destruir();
    }, []);

    return (
        <section className="galaxia-tela" ref={telaRef} aria-label="Mapa galáctico interativo">
            <canvas id="canvas-galaxia" ref={canvasRef} aria-hidden="true" />

            <div className="galaxia-hud-topo">
                <span className="galaxia-coord" aria-live="polite">
                    {coord}
                </span>
                <p>Arraste para explorar, use a roda do mouse para aproximar e selecione um mundo para iniciar o salto hiperespacial.</p>
            </div>

            <div className="galaxia-planetas-layer" aria-label="Sistemas planetários detectados">
                {PLANETAS.map(p => {
                    const escanear = () => setCoord(`ESCANEANDO // ${p.codigo} // ${p.especieCurta}`);
                    return (
                        <button
                            key={p.id}
                            ref={el => (marcadoresRef.current[p.id] = el)}
                            type="button"
                            className={`planeta-marcador${planetaSelecionado === p.id ? ' selecionado' : ''}${p.novo ? ' planeta-marcador--novo' : ''}`}
                            style={{ '--planeta-cor': p.cor }}
                            aria-pressed={planetaSelecionado === p.id}
                            aria-label={`Abrir dossiê: ${p.planeta} — ${p.especie}`}
                            onPointerEnter={escanear}
                            onFocus={escanear}
                            onPointerLeave={() => setCoord(COORD_PADRAO)}
                            onBlur={() => setCoord(COORD_PADRAO)}
                            onClick={e => {
                                e.stopPropagation();
                                setCoord(`SALTO HIPERESPACIAL // ${p.codigo}`);
                                aoEscolher(p);
                            }}
                        >
                            <span className="planeta-marcador__orbe planeta-marcador__orbe--imagem" aria-hidden="true">
                                <img src={asset(p.imagemPlaneta)} alt="" draggable={false} />
                            </span>
                            <span className="planeta-marcador__etiqueta">
                                <strong>
                                    {p.planeta}
                                    {p.novo && <em className="planeta-marcador__novo">NOVO</em>}
                                </strong>
                                <small>{p.codigo}</small>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="galaxia-hud-rodape">
                <span>SISTEMAS DETECTADOS: {String(PLANETAS.length).padStart(2, '0')} MUNDOS DO QUICKSTART</span>
                <div className="galaxia-controles" aria-label="Controles do mapa">
                    <button type="button" className="galaxia-btn-reset galaxia-btn-zoom" aria-label="Diminuir zoom" onClick={() => motorRef.current?.zoomMenos()}>
                        −
                    </button>
                    <button type="button" className="galaxia-btn-reset galaxia-btn-zoom" aria-label="Aumentar zoom" onClick={() => motorRef.current?.zoomMais()}>
                        +
                    </button>
                    <button type="button" className="galaxia-btn-reset" onClick={() => motorRef.current?.centralizar()}>
                        CENTRALIZAR ÓRBITA
                    </button>
                </div>
            </div>
        </section>
    );
}
