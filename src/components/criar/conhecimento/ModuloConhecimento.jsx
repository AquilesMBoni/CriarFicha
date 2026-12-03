'use client';

import { useFicha } from '@/context/FichaContext';
import { CONHECIMENTOS } from '@/data/conhecimentos';
import { TRACOS } from '@/data/tracos';
import GradeSelecionavel from '../comum/GradeSelecionavel';
import AvisosBonus from '../comum/AvisosBonus';
import { tracoPermitido } from '@/lib/calculos';
import { tr } from '@/lib/idioma';

const contador = (ids, lista, gratis) => {
    const pax = ids.filter(id => !gratis.has(id)).reduce((t, id) => t + (lista.find(i => i.id === id)?.custo || 0), 0);
    return tr(`${ids.length} selecionado${ids.length === 1 ? '' : 's'} (${pax} PAX)`, `${ids.length} selected (${pax} PAX)`);
};

/** MÓDULO 03 — CONHECIMENTOS & TRAÇOS */
export default function ModuloConhecimento() {
    const { rascunho, resumo } = useFicha();
    const { conhecimentosGratis, tracosGratis } = resumo.bonus;

    return (
        <>
            <header className="secao-cabecalho">
                <span className="secao-etiqueta">{tr('MÓDULO 03 // TREINAMENTO & IDENTIDADE (QUICKSTART)', 'MODULE 03 // TRAINING & IDENTITY (QUICKSTART)')}</span>
                <h2>{tr('Conhecimentos & Traços', 'Skills & Traits')}</h2>
                {tr(
                    <p>
                        Sem o Conhecimento adequado, você ainda pode tentar um teste, mas rola com <strong>Desvantagem</strong>. Cada Conhecimento custa <strong>4 PAX</strong>; Traços custam{' '}
                        <strong>2 PAX (Básico)</strong> ou <strong>4 PAX (Intermediário)</strong>.
                    </p>,
                    <p>
                        Without the right Skill you can still attempt a Test, but you roll with <strong>Disadvantage</strong>. Each Skill costs <strong>4 PAX</strong>; Traits cost{' '}
                        <strong>2 PAX (Basic)</strong> or <strong>4 PAX (Intermediary)</strong>.
                    </p>
                )}
                <AvisosBonus modulo="conhecimento" />
            </header>

            <div className="bloco-subsecao">
                <div className="subsecao-titulo-linha">
                    <h3>{tr('Conhecimentos (4 PAX cada)', 'Skills (4 PAX each)')}</h3>
                    <span className="badge-omnitrix">{contador(rascunho.conhecimentos, CONHECIMENTOS, conhecimentosGratis)}</span>
                </div>
                <GradeSelecionavel
                    categoria="conhecimentos"
                    itens={CONHECIMENTOS}
                    gratis={conhecimentosGratis}
                    rotuloPesquisa={tr('conhecimentos', 'skills')}
                    mapear={c => ({ tag: tr(c.nomeEn, 'QUICKSTART SKILL'), resumo: c.resumo, lista: c.habilidades, categoria: tr('CONHECIMENTO', 'SKILL') })}
                />
            </div>

            <div className="bloco-subsecao">
                <div className="subsecao-titulo-linha">
                    <h3>{tr('Traços Básicos (2 PAX) & Intermediários (4 PAX)', 'Basic (2 PAX) & Intermediary (4 PAX) Traits')}</h3>
                    <span className="badge-omnitrix">{contador(rascunho.tracos, TRACOS, tracosGratis)}</span>
                </div>
                <GradeSelecionavel
                    categoria="tracos"
                    itens={TRACOS}
                    gratis={tracosGratis}
                    rotuloPesquisa={tr('traços', 'traits')}
                    bloqueio={t => (tracoPermitido(t, rascunho.origem.planetaId) ? null : tr('Só Galvanianos / espécies pequenas', 'Galvans / small species only'))}
                    mapear={t => ({ tag: tr(`${t.tierTraco} • ${t.nomeEn}`, `${t.tierTraco} Trait`), resumo: t.desc, categoria: tr(`TRAÇO ${t.tierTraco.toUpperCase()}`, `${t.tierTraco.toUpperCase()} TRAIT`) })}
                />
            </div>
        </>
    );
}
