'use client';

import { useFicha } from '@/context/FichaContext';
import { tr } from '@/lib/idioma';

const rotulos = () => ({
    atributos: tr('Atributos', 'Attributes'),
    energia: tr('Energia', 'Energy'),
    aptidoes: tr('Aptidões', 'Aptitudes'),
    conhecimentos: tr('Conhecimentos', 'Skills'),
    tracos: tr('Traços', 'Traits'),
    equipamentos: tr('Equipamentos', 'Gear')
});

/**
 * Saldo de PAX único para todos os módulos (antes cada aba contava o seu).
 * Passe o mouse/foco para ver onde os pontos foram gastos.
 */
export default function PaxHud() {
    const { rascunho, resumo } = useFicha();
    const { paxDisponivel, tier, pax } = resumo;
    const pct = Math.min(100, Math.max(0, ((tier.paxTotal - paxDisponivel) / tier.paxTotal) * 100));
    const cor = paxDisponivel < 0 ? '#ff7c7c' : paxDisponivel === 0 ? '#fbbf24' : 'var(--verde-claro)';

    return (
        <div className="hud-pax-global hud-pax-global--detalhado" tabIndex={0} aria-label={tr(`PAX disponível: ${paxDisponivel} de ${tier.paxTotal}`, `PAX available: ${paxDisponivel} of ${tier.paxTotal}`)}>
            <span className="hud-pax-tier">{rascunho.tier ? `TIER ${rascunho.tier}` : tr('SEM TIER (D)', 'NO TIER (D)')}</span>
            <span className="hud-pax-separador">//</span>
            <span className="hud-pax-saldo">
                PAX: <strong style={{ color: cor }}>{paxDisponivel}</strong> / <small>{tier.paxTotal}</small>
            </span>
            <span className="hud-pax-barra" aria-hidden="true">
                <span style={{ width: `${pct}%`, background: cor }} />
            </span>

            <span className="hud-pax-detalhe" role="tooltip">
                <strong>{tr('ONDE O PAX FOI GASTO', 'WHERE YOUR PAX WENT')}</strong>
                {Object.entries(rotulos()).map(([chave, rotulo]) => (
                    <span key={chave}>
                        {rotulo}
                        <b>{pax[chave]} PAX</b>
                    </span>
                ))}
                <span className="hud-pax-detalhe__total">
                    {tr('Total gasto', 'Total spent')}
                    <b>{resumo.paxGasto} PAX</b>
                </span>
            </span>
        </div>
    );
}
