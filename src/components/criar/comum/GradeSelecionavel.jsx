'use client';

import { useRef, useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { calcularResumo } from '@/lib/calculos';
import BarraPesquisa, { normalizarTexto } from './BarraPesquisa';
import CardSelecionavel from './CardSelecionavel';
import { tr } from '@/lib/idioma';
import { useCelular } from '@/lib/useMidia';

/**
 * Grade pesquisável de itens (conhecimentos, traços ou equipamentos).
 * mapear(item) → { titulo, tag, resumo, lista, categoria } para o card.
 * bloqueio(item) → texto do motivo quando o item não pode ser escolhido.
 */
export default function GradeSelecionavel({ categoria, itens, mapear, gratis, rotuloPesquisa, bloqueio, className = '' }) {
    const { rascunho, resumo, alternarItem } = useFicha();
    const [termo, setTermo] = useState('');
    const [destaque, setDestaque] = useState(null);
    /* Celular: lista com um item aberto por vez */
    const celular = useCelular();
    const [aberto, setAberto] = useState(null);
    const refs = useRef({});

    const t = normalizarTexto(termo);
    const visiveis = itens.filter(item => {
        if (!t) return true;
        const m = mapear(item);
        return normalizarTexto(`${item.nome} ${item.nomeEn || ''} ${m.tag || ''} ${m.resumo || ''} ${(m.lista || []).join(' ')}`).includes(t);
    });

    const custoReal = id => {
        if (rascunho[categoria].includes(id)) return 0;
        return calcularResumo({ ...rascunho, [categoria]: [...rascunho[categoria], id] }).paxGasto - resumo.paxGasto;
    };

    return (
        <>
            <BarraPesquisa
                rotulo={rotuloPesquisa}
                termo={termo}
                aoMudar={setTermo}
                itens={itens.map(i => ({ id: i.id, nome: i.nome, nomeEn: i.nomeEn, desc: mapear(i).resumo, categoria: mapear(i).categoria }))}
                aoEscolher={item => {
                    if (!rascunho[categoria].includes(item.id)) alternarItem(categoria, item.id);
                    setDestaque(item.id);
                    setAberto(item.id);
                    setTimeout(() => setDestaque(null), 1400);
                    refs.current[item.id]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
            />

            <div className={`grid-cards-jlu ${className}${celular ? ' grid-cards-jlu--lista' : ''}`}>
                {visiveis.map(item => {
                    const m = mapear(item);
                    const selecionado = rascunho[categoria].includes(item.id);
                    const custo = custoReal(item.id);
                    const bloqueado = bloqueio?.(item) || null;
                    return (
                        <CardSelecionavel
                            key={item.id}
                            ref={el => (refs.current[item.id] = el)}
                            titulo={item.nome}
                            custo={item.custo}
                            gratis={!bloqueado && (gratis.has(item.id) || (!selecionado && item.custo > 0 && custo === 0))}
                            tag={m.tag}
                            resumo={m.resumo}
                            lista={m.lista}
                            selecionado={selecionado}
                            semPax={custo > resumo.paxDisponivel}
                            bloqueado={bloqueado}
                            destaque={destaque === item.id}
                            aoAlternar={() => alternarItem(categoria, item.id)}
                            compacto={Boolean(celular)}
                            aberto={aberto === item.id}
                            aoAbrir={() => setAberto(atual => (atual === item.id ? null : item.id))}
                        />
                    );
                })}
                {visiveis.length === 0 && <p className="grade-vazia">{tr('Nada encontrado para', 'Nothing found for')} “{termo}”.</p>}
            </div>
        </>
    );
}
