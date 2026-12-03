'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { asset } from '@/lib/asset';
import { useInterface } from '@/context/InterfaceContext';
import { imagemEspecieDoTema } from '@/data/planetas';
import { tr } from '@/lib/idioma';

/** Cartão holográfico da espécie (inclinação 3D) + modal em tela cheia. */
export default function CartaoEspecie({ planeta }) {
    const [aberto, setAberto] = useState(false);
    const [erroImagem, setErroImagem] = useState(false);
    const { modoAlbedo } = useInterface();
    const imagem = imagemEspecieDoTema(planeta, modoAlbedo);

    useEffect(() => setErroImagem(false), [imagem]);

    useEffect(() => {
        if (!aberto) return;
        document.body.style.overflow = 'hidden';
        const aoTecla = e => e.key === 'Escape' && setAberto(false);
        document.addEventListener('keydown', aoTecla);
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', aoTecla);
        };
    }, [aberto]);

    const conteudo =
        imagem && !erroImagem ? (
            <img src={asset(imagem)} alt={tr(`Imagem da espécie ${planeta.especie}`, `${planeta.especie} species image`)} loading="lazy" onError={() => setErroImagem(true)} />
        ) : (
            <div className="especie-holograma-placeholder">
                <span className="especie-holograma-placeholder__simbolo" aria-hidden="true">
                    {planeta.simbolo || '✦'}
                </span>
                <strong>{planeta.especie}</strong>
                <small>{tr('PROJEÇÃO HOLOGRÁFICA // ARQUIVO VISUAL PENDENTE', 'HOLOGRAPHIC PROJECTION // VISUAL FILE PENDING')}</small>
            </div>
        );

    return (
        <div className="especie-imagem-wrapper">
            <div
                className="especie-imagem-card"
                tabIndex={0}
                role="button"
                aria-label={tr('Ampliar imagem da espécie', 'Enlarge species image')}
                onClick={() => setAberto(true)}
                onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setAberto(true);
                    }
                }}
                onPointerMove={e => {
                    if (e.pointerType === 'touch') return;
                    const el = e.currentTarget;
                    const r = el.getBoundingClientRect();
                    const x = (e.clientX - r.left) / r.width;
                    const y = (e.clientY - r.top) / r.height;
                    el.style.setProperty('--mx', `${x * 100}%`);
                    el.style.setProperty('--my', `${y * 100}%`);
                    el.style.transform = `rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 9}deg)`;
                }}
                onPointerLeave={e => (e.currentTarget.style.transform = 'rotateX(0deg) rotateY(0deg)')}
            >
                <div className="especie-imagem-brilho" />
                <div className="especie-imagem-conteudo">{conteudo}</div>
                <span className="especie-imagem-dica">{tr('⌕ CLIQUE PARA TELA CHEIA', '⌕ CLICK FOR FULL SCREEN')}</span>
            </div>

            {aberto &&
                createPortal(
                    <div
                        className="especie-modal-fullscreen"
                        role="dialog"
                        aria-modal="true"
                        aria-label={tr('Visualização ampliada da espécie', 'Enlarged species view')}
                        onClick={e => e.target === e.currentTarget && setAberto(false)}
                    >
                        <button type="button" className="especie-modal-fechar" aria-label={tr('Fechar visualização', 'Close view')} onClick={() => setAberto(false)} autoFocus>
                            ✕
                        </button>
                        <div className="especie-modal-palco">{conteudo}</div>
                        <p className="especie-modal-legenda">{planeta.especie}</p>
                    </div>,
                    document.body
                )}
        </div>
    );
}
