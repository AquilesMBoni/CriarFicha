'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { iniciarTunelEstrelas, preCarregarImagem } from '@/lib/efeitos/viagemEspacial';
import { asset } from '@/lib/asset';
import { ASSETS_ORIGEM } from '@/data/planetas';
import { tr } from '@/lib/idioma';

/* =========================================================
   TRANSIÇÃO DE VIAGEM ESPACIAL (DOBRA HIPERESPACIAL)
   iniciar({ aoRevelar, aoFinalizar, ...textos })
   - aoRevelar() monta a tela de destino por trás do túnel e pode
     devolver Promises extras (ex.: carregamento do modelo 3D);
   - a barra de progresso é real: espera imagens + Promises extras.
========================================================= */
const ViagemContext = createContext({ iniciar: (op) => { op?.aoRevelar?.(); op?.aoFinalizar?.(); } });

const padrao = () => ({
    setor: tr('DOBRA ESPACIAL // MAPA GALÁCTICO', 'SPACE FOLD // GALAXY MAP'),
    tituloInicial: tr('INICIANDO SALTO...', 'STARTING JUMP...'),
    detalheInicial: tr('SINCRONIZANDO SISTEMAS ESTELARES', 'SYNCING STAR SYSTEMS'),
    tituloMeio: tr('ATRAVESSANDO SETOR...', 'CROSSING SECTOR...'),
    detalheMeio: tr('CARREGANDO PLANETAS E ESPÉCIES', 'LOADING PLANETS AND SPECIES'),
    assets: ASSETS_ORIGEM,
    tempoMinimoMs: 950
});

export function ViagemEspacialProvider({ children }) {
    const canvasRef = useRef(null);
    const [estado, setEstado] = useState({ fase: 'oculta', pct: 0, titulo: '', detalhe: '', setor: '' });

    /* Pré-carrega as imagens dos planetas em segundo plano ao abrir o hub */
    useEffect(() => {
        const t = setTimeout(() => ASSETS_ORIGEM.forEach(src => preCarregarImagem(asset(src))), 900);
        return () => clearTimeout(t);
    }, []);

    const iniciar = useCallback((opcoes = {}) => {
        const op = { ...padrao(), ...opcoes };
        const tunel = iniciarTunelEstrelas(canvasRef.current);
        setEstado({ fase: 'ativa', pct: 8, titulo: op.tituloInicial, detalhe: op.detalheInicial, setor: op.setor });

        setTimeout(() => {
            const retorno = op.aoRevelar?.();
            const extras = Array.isArray(retorno) ? retorno : retorno ? [retorno] : [];
            const tarefas = [...op.assets.map(src => preCarregarImagem(asset(src))), ...extras];
            const total = Math.max(1, tarefas.length);
            let feitas = 0;
            let encerrado = false;

            tarefas.forEach(t =>
                Promise.resolve(t).then(() => {
                    feitas++;
                    const pct = Math.min(100, Math.max(12, Math.round((feitas / total) * 100)));
                    setEstado(s =>
                        s.fase !== 'ativa'
                            ? s
                            : { ...s, pct, ...(pct >= 50 ? { titulo: op.tituloMeio, detalhe: op.detalheMeio } : {}) }
                    );
                })
            );

            const concluir = () => {
                if (encerrado) return;
                encerrado = true;
                tunel.acelerar();
                setEstado(s => ({ ...s, pct: 100, titulo: tr('ENTRANDO EM ÓRBITA', 'ENTERING ORBIT'), detalhe: tr('SISTEMAS PRONTOS', 'SYSTEMS READY') }));
                setTimeout(() => {
                    setEstado(s => ({ ...s, fase: 'chegando' }));
                    setTimeout(() => {
                        tunel.destruir();
                        setEstado(s => ({ ...s, fase: 'oculta' }));
                        op.aoFinalizar?.();
                    }, 460);
                }, 240);
            };

            const limite = setTimeout(concluir, 5000);
            Promise.all([Promise.all(tarefas), new Promise(r => setTimeout(r, op.tempoMinimoMs))]).then(() => {
                clearTimeout(limite);
                concluir();
            });
        }, 220);
    }, []);

    return (
        <ViagemContext.Provider value={{ iniciar }}>
            {children}
            <div
                className={`viagem-espacial${estado.fase === 'ativa' ? ' ativa' : ''}${estado.fase === 'chegando' ? ' chegando' : ''}`}
                aria-hidden={estado.fase !== 'ativa'}
            >
                <canvas id="canvas-viagem-espacial" ref={canvasRef} />
                <div className="viagem-espacial__hud">
                    <span className="viagem-espacial__setor">{estado.setor}</span>
                    <h2>{estado.titulo}</h2>
                    <div className="viagem-espacial__barra">
                        <div className="viagem-espacial__barra-fill" style={{ width: `${estado.pct}%` }} />
                    </div>
                    <div className="viagem-espacial__rodape">
                        <span>{estado.detalhe}</span>
                        <span>{estado.pct}%</span>
                    </div>
                </div>
            </div>
        </ViagemContext.Provider>
    );
}

export const useViagemEspacial = () => useContext(ViagemContext);
