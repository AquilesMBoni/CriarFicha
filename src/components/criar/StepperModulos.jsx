'use client';

import { useFicha } from '@/context/FichaContext';
import { MODULOS } from './modulos';
import { tr } from '@/lib/idioma';

/** Linha de progresso clicável no topo do módulo aberto. */
export default function StepperModulos({ ativo, aoTrocar }) {
    const { resumo } = useFicha();

    return (
        <nav className="stepper-modulos" aria-label={tr('Etapas da ficha', 'Sheet steps')}>
            {MODULOS.map((m, i) => {
                const concluido = resumo.status[m.id];
                const atual = m.id === ativo;
                return (
                    <button
                        key={m.id}
                        type="button"
                        className={`stepper-modulos__item${atual ? ' atual' : ''}${concluido ? ' concluido' : ''}`}
                        aria-current={atual ? 'step' : undefined}
                        onClick={() => !atual && aoTrocar(m.id)}
                    >
                        <span className="stepper-modulos__num">{concluido ? '✓' : m.numero}</span>
                        <span className="stepper-modulos__nome">{m.titulo}</span>
                        {i < MODULOS.length - 1 && <span className="stepper-modulos__linha" aria-hidden="true" />}
                    </button>
                );
            })}
        </nav>
    );
}
