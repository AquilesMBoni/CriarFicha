'use client';

import { useFicha } from '@/context/FichaContext';

/** Mostra os bônus gratuitos de regra que valem para este módulo. */
export default function AvisosBonus({ modulo }) {
    const { resumo } = useFicha();
    const avisos = resumo.bonus.avisos.filter(a => a.modulo === modulo);
    if (!avisos.length) return null;
    return (
        <div className="aviso-bonus-gratis">
            {avisos.map(a => (
                <span key={a.texto}>★ {a.texto}</span>
            ))}
        </div>
    );
}
