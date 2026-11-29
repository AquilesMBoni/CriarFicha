'use client';

import { useEffect, useRef } from 'react';
import { iniciarRastroMouse } from '@/lib/efeitos/bolhas';

/** Rastro de bolhas que segue o mouse em todas as páginas. */
export default function RastroBolhas() {
    const canvasRef = useRef(null);
    useEffect(() => iniciarRastroMouse(canvasRef.current), []);
    return <canvas id="canvas-bolhas" ref={canvasRef} aria-hidden="true" />;
}
