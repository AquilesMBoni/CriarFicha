'use client';

import { useCartasSumo } from '@/context/CartasSumoContext';
import { IMAGEM_CARTA } from '@/data/cartasSumo';
import { asset } from '@/lib/asset';

/**
 * Cartinha de sumô escondida. Some depois de coletada.
 * A posição vem de quem a usa (className / style); `rotacao` inclina a carta.
 */
export default function CartaSumo({ id, className = '', style, rotacao = 0 }) {
    const { hidratado, coletadas, coletar } = useCartasSumo();
    if (!hidratado || coletadas.includes(id)) return null;

    return (
        <button
            type="button"
            className={`carta-sumo-escondida ${className}`}
            style={{ '--carta-rot': `${rotacao}deg`, ...style }}
            aria-label="Carta de sumô escondida"
            onPointerDown={e => e.stopPropagation()}
            onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                coletar(id, e.currentTarget, rotacao);
            }}
        >
            <img src={asset(IMAGEM_CARTA)} alt="" draggable={false} />
        </button>
    );
}
