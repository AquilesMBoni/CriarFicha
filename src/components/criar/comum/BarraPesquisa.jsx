'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { tr } from '@/lib/idioma';

export const normalizarTexto = texto =>
    String(texto || '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .trim();

/**
 * Pesquisa com autocomplete (setas, Enter, Esc).
 * - termo / aoMudar: filtra a grade de cards no pai
 * - aoEscolher(item): seleciona o item sugerido
 */
export default function BarraPesquisa({ itens, termo, aoMudar, aoEscolher, rotulo }) {
    const id = useId();
    const caixaRef = useRef(null);
    const [aberto, setAberto] = useState(false);
    const [indice, setIndice] = useState(-1);

    const t = normalizarTexto(termo);
    const resultados = t ? itens.filter(i => normalizarTexto(`${i.nome} ${i.nomeEn || ''} ${i.categoria} ${i.busca || ''}`).includes(t)) : [];

    useEffect(() => {
        const fora = e => !caixaRef.current?.contains(e.target) && setAberto(false);
        document.addEventListener('pointerdown', fora);
        return () => document.removeEventListener('pointerdown', fora);
    }, []);

    const escolher = item => {
        if (!item) return;
        aoMudar(item.nome);
        setAberto(false);
        setIndice(-1);
        aoEscolher(item);
    };

    return (
        <div className="detalhes-pesquisa" ref={caixaRef}>
            <div className="detalhes-pesquisa__campo" role="combobox" aria-expanded={aberto && t.length > 0} aria-owns={`${id}-lista`} aria-haspopup="listbox">
                <svg className="detalhes-pesquisa__lupa" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
                    <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
                <input
                    type="text"
                    className="detalhes-pesquisa__input"
                    placeholder={tr(`Pesquisar ${rotulo}...`, `Search ${rotulo}...`)}
                    autoComplete="off"
                    aria-autocomplete="list"
                    aria-controls={`${id}-lista`}
                    aria-label={tr(`Pesquisar ${rotulo}`, `Search ${rotulo}`)}
                    value={termo}
                    onChange={e => {
                        aoMudar(e.target.value);
                        setAberto(true);
                        setIndice(-1);
                    }}
                    onFocus={() => termo && setAberto(true)}
                    onKeyDown={e => {
                        if (e.key === 'Escape') return setAberto(false);
                        if (!aberto || !resultados.length) return;
                        if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            setIndice(i => (i + 1) % resultados.length);
                        } else if (e.key === 'ArrowUp') {
                            e.preventDefault();
                            setIndice(i => (i - 1 + resultados.length) % resultados.length);
                        } else if (e.key === 'Enter') {
                            e.preventDefault();
                            escolher(resultados[Math.max(0, indice)]);
                        }
                    }}
                />
                {termo && (
                    <button type="button" className="detalhes-pesquisa__limpar" aria-label={tr('Limpar pesquisa', 'Clear search')} title={tr('Limpar pesquisa', 'Clear search')} onClick={() => aoMudar('')}>
                        ✕
                    </button>
                )}
            </div>

            <ul id={`${id}-lista`} className={`detalhes-pesquisa__dropdown${aberto && t ? '' : ' oculto'}`} role="listbox" aria-label={tr(`Sugestões de ${rotulo}`, `${rotulo} suggestions`)}>
                {resultados.length === 0 ? (
                    <li className="detalhes-pesquisa__vazio">{tr('Nenhum resultado', 'No results')}</li>
                ) : (
                    resultados.map((item, i) => (
                        <li
                            key={item.id}
                            className={`detalhes-pesquisa__item${i === indice ? ' ativo' : ''}`}
                            role="option"
                            aria-selected={i === indice}
                            onMouseEnter={() => setIndice(i)}
                            onMouseDown={e => {
                                e.preventDefault();
                                escolher(item);
                            }}
                        >
                            <div className="detalhes-pesquisa__item-info">
                                <span className="detalhes-pesquisa__item-nome">{item.nome}</span>
                                {item.desc && <span className="detalhes-pesquisa__item-desc">{item.desc}</span>}
                            </div>
                            <span className="detalhes-pesquisa__item-tag">{item.categoria}</span>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
}
