'use client';

import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext({ notificar: () => {} });

/** Avisos rápidos no rodapé (PAX insuficiente, ficha salva etc.). */
export function ToastProvider({ children }) {
    const [aviso, setAviso] = useState(null);
    const timer = useRef(null);

    const notificar = useCallback((texto, tipo = 'info') => {
        clearTimeout(timer.current);
        setAviso({ texto, tipo, chave: Date.now() });
        timer.current = setTimeout(() => setAviso(null), 3600);
    }, []);

    return (
        <ToastContext.Provider value={{ notificar }}>
            {children}
            <div
                className={`toast-pax-aviso toast-pax-aviso--${aviso?.tipo || 'info'}${aviso ? ' visivel' : ''}`}
                role="status"
                aria-live="polite"
            >
                {aviso?.texto}
            </div>
        </ToastContext.Provider>
    );
}

export const useToast = () => useContext(ToastContext);
