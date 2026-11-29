'use client';

import { forwardRef, useImperativeHandle, useRef } from 'react';

/**
 * Título dividido em palavras e letras (.titulo-palavra / .titulo-letra).
 * O componente pai pega as letras via ref.letras() para animar com bolhas.
 */
const TituloBolhas = forwardRef(function TituloBolhas({ as: Tag = 'h2', texto, className, id }, ref) {
    const raiz = useRef(null);
    useImperativeHandle(ref, () => ({
        elemento: () => raiz.current,
        letras: () => Array.from(raiz.current?.querySelectorAll('.titulo-letra') || [])
    }));

    const palavras = texto.replace(/\s+/g, ' ').trim().split(' ');

    return (
        <Tag ref={raiz} id={id} className={className} aria-label={texto}>
            {palavras.map((palavra, i) => (
                <span key={i} aria-hidden="true">
                    <span className="titulo-palavra">
                        {Array.from(palavra).map((letra, j) => (
                            <span key={j} className="titulo-letra">
                                {letra}
                            </span>
                        ))}
                    </span>
                    {i < palavras.length - 1 ? ' ' : null}
                </span>
            ))}
        </Tag>
    );
});

export default TituloBolhas;
