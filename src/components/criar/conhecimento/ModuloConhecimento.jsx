'use client';

import { useFicha } from '@/context/FichaContext';
import { CONHECIMENTOS } from '@/data/conhecimentos';
import { TRACOS } from '@/data/tracos';
import GradeSelecionavel from '../comum/GradeSelecionavel';
import AvisosBonus from '../comum/AvisosBonus';
import { tracoPermitido } from '@/lib/calculos';

const contador = (ids, lista, gratis) => {
    const pax = ids.filter(id => !gratis.has(id)).reduce((t, id) => t + (lista.find(i => i.id === id)?.custo || 0), 0);
    return `${ids.length} selecionado${ids.length === 1 ? '' : 's'} (${pax} PAX)`;
};

/** MÓDULO 03 — CONHECIMENTOS & TRAÇOS */
export default function ModuloConhecimento() {
    const { rascunho, resumo } = useFicha();
    const { conhecimentosGratis, tracosGratis } = resumo.bonus;

    return (
        <>
            <header className="secao-cabecalho">
                <span className="secao-etiqueta">MÓDULO 03 // TREINAMENTO &amp; IDENTIDADE (QUICKSTART)</span>
                <h2>Conhecimentos &amp; Traços</h2>
                <p>
                    Sem o Conhecimento adequado, você ainda pode tentar um teste, mas rola com <strong>Desvantagem</strong>. Cada Conhecimento custa <strong>4 PAX</strong>; Traços custam{' '}
                    <strong>2 PAX (Básico)</strong> ou <strong>4 PAX (Intermediário)</strong>.
                </p>
                <AvisosBonus modulo="conhecimento" />
            </header>

            <div className="bloco-subsecao">
                <div className="subsecao-titulo-linha">
                    <h3>Conhecimentos (4 PAX cada)</h3>
                    <span className="badge-omnitrix">{contador(rascunho.conhecimentos, CONHECIMENTOS, conhecimentosGratis)}</span>
                </div>
                <GradeSelecionavel
                    categoria="conhecimentos"
                    itens={CONHECIMENTOS}
                    gratis={conhecimentosGratis}
                    rotuloPesquisa="conhecimentos"
                    mapear={c => ({ tag: c.nomeEn, resumo: c.resumo, lista: c.habilidades, categoria: 'CONHECIMENTO' })}
                />
            </div>

            <div className="bloco-subsecao">
                <div className="subsecao-titulo-linha">
                    <h3>Traços Básicos (2 PAX) &amp; Intermediários (4 PAX)</h3>
                    <span className="badge-omnitrix">{contador(rascunho.tracos, TRACOS, tracosGratis)}</span>
                </div>
                <GradeSelecionavel
                    categoria="tracos"
                    itens={TRACOS}
                    gratis={tracosGratis}
                    rotuloPesquisa="traços"
                    bloqueio={t => (tracoPermitido(t, rascunho.origem.planetaId) ? null : 'Só Galvanianos / espécies pequenas')}
                    mapear={t => ({ tag: `${t.tierTraco} • ${t.nomeEn}`, resumo: t.desc, categoria: `TRAÇO ${t.tierTraco.toUpperCase()}` })}
                />
            </div>
        </>
    );
}
