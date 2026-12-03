'use client';

import Link from 'next/link';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CARTAS_SUMO, IMAGEM_CARTA, TOTAL_CARTAS, lerCartas, salvarCartas } from '@/data/cartasSumo';
import { asset } from '@/lib/asset';

/**
 * Caça às cartas de sumô: guarda quais cartas já foram achadas e mostra a
 * revelação (a cartinha sai do esconderijo, vai para o centro da tela e cresce).
 * Achar as cinco desbloqueia o planeta Arburia no mapa galáctico.
 */
const CartasSumoContext = createContext({
    hidratado: false,
    coletadas: [],
    arburiaDesbloqueado: false,
    coletar: () => {}
});

/* Tempo da carta indo para o centro (igual à transição do CSS) */
const SAIDA_MS = 380;

export function CartasSumoProvider({ children }) {
    const [coletadas, setColetadas] = useState([]);
    const [hidratado, setHidratado] = useState(false);
    const [revelacao, setRevelacao] = useState(null);
    const coletadasRef = useRef([]);
    const timerSaida = useRef(null);

    useEffect(() => {
        const salvas = lerCartas();
        coletadasRef.current = salvas;
        setColetadas(salvas);
        setHidratado(true);
    }, []);

    const coletar = useCallback((id, elemento, rotacao = 0) => {
        if (coletadasRef.current.includes(id) || !CARTAS_SUMO.some(c => c.id === id)) return;
        const novas = [...coletadasRef.current, id];
        coletadasRef.current = novas;
        salvarCartas(novas);
        setColetadas(novas);

        const r = elemento.getBoundingClientRect();
        clearTimeout(timerSaida.current);
        setRevelacao({
            id,
            numero: novas.length,
            completa: novas.length >= TOTAL_CARTAS,
            rotacao,
            origem: { left: r.left, top: r.top, width: r.width },
            fase: 'saindo-do-esconderijo',
            chave: Date.now()
        });
    }, []);

    /* Dois quadros na posição do esconderijo e depois a transição até o centro
       (o timer garante a saída mesmo se os quadros atrasarem, ex.: aba em segundo plano) */
    useEffect(() => {
        if (revelacao?.fase !== 'saindo-do-esconderijo') return;
        const avancar = () => setRevelacao(v => (v && v.fase === 'saindo-do-esconderijo' ? { ...v, fase: 'centro' } : v));
        let r2;
        const r1 = requestAnimationFrame(() => {
            r2 = requestAnimationFrame(avancar);
        });
        const t = setTimeout(avancar, 80);
        return () => {
            cancelAnimationFrame(r1);
            cancelAnimationFrame(r2);
            clearTimeout(t);
        };
    }, [revelacao?.fase, revelacao?.chave]);

    const fechar = useCallback(() => {
        setRevelacao(v => (v && v.fase !== 'fechando' ? { ...v, fase: 'fechando' } : v));
        clearTimeout(timerSaida.current);
        timerSaida.current = setTimeout(() => setRevelacao(null), SAIDA_MS);
    }, []);

    useEffect(() => {
        if (!revelacao) return;
        /* Captura na janela: o Esc fecha só a carta, sem chegar ao módulo/modal que está por baixo */
        const aoTecla = e => {
            if (e.key !== 'Escape') return;
            e.stopPropagation();
            fechar();
        };
        window.addEventListener('keydown', aoTecla, true);
        return () => window.removeEventListener('keydown', aoTecla, true);
    }, [revelacao, fechar]);

    useEffect(() => () => clearTimeout(timerSaida.current), []);

    const valor = useMemo(
        () => ({ hidratado, coletadas, arburiaDesbloqueado: coletadas.length >= TOTAL_CARTAS, coletar }),
        [hidratado, coletadas, coletar]
    );

    const noEsconderijo = revelacao?.fase === 'saindo-do-esconderijo';

    return (
        <CartasSumoContext.Provider value={valor}>
            {children}

            {revelacao && (
                <div
                    key={revelacao.chave}
                    className={`carta-sumo-revelacao fase-${revelacao.fase}${revelacao.completa ? ' completa' : ''}`}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Carta de sumô encontrada"
                    onClick={fechar}
                >
                    <div className="carta-sumo-revelacao__fundo" aria-hidden="true" />
                    <img
                        className="carta-sumo-revelacao__carta"
                        src={asset(IMAGEM_CARTA)}
                        alt="Carta de sumô dourada"
                        draggable={false}
                        style={
                            noEsconderijo
                                ? {
                                      left: revelacao.origem.left,
                                      top: revelacao.origem.top,
                                      width: revelacao.origem.width,
                                      transform: `translate(0, 0) rotate(${revelacao.rotacao}deg) rotateY(0deg)`
                                  }
                                : undefined
                        }
                    />

                    <div className="carta-sumo-revelacao__info" onClick={e => e.stopPropagation()}>
                        <span className="carta-sumo-revelacao__tag">
                            {revelacao.completa ? 'COLEÇÃO COMPLETA' : 'CARTA DE SUMÔ ENCONTRADA'}
                        </span>
                        <strong className="carta-sumo-revelacao__contagem">
                            {revelacao.numero} / {TOTAL_CARTAS}
                        </strong>
                        <div className="carta-sumo-revelacao__slots" aria-hidden="true">
                            {CARTAS_SUMO.map((c, i) => (
                                <span key={c.id} className={i < revelacao.numero ? 'cheio' : ''} />
                            ))}
                        </div>
                        <p>
                            {revelacao.completa ? (
                                <>
                                    Um novo mundo apareceu no mapa galáctico: <b>ARBURIA</b>, o planeta natal dos Pelarotas Arburianos.
                                </>
                            ) : TOTAL_CARTAS - revelacao.numero === 1 ? (
                                'Falta só uma. Ela está escondida em algum lugar do site...'
                            ) : (
                                `Faltam ${TOTAL_CARTAS - revelacao.numero}. Continue procurando pelo site...`
                            )}
                        </p>
                        <div className="carta-sumo-revelacao__acoes">
                            {revelacao.completa && (
                                <Link href="/criar-fichas/#origem" className="carta-sumo-revelacao__botao principal" onClick={fechar}>
                                    VER ARBURIA NO MAPA
                                </Link>
                            )}
                            <button type="button" className="carta-sumo-revelacao__botao" onClick={fechar} autoFocus>
                                {revelacao.completa ? 'FECHAR' : 'CONTINUAR PROCURANDO'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </CartasSumoContext.Provider>
    );
}

export const useCartasSumo = () => useContext(CartasSumoContext);
