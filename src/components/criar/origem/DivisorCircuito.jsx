'use client';

import { useEffect, useRef } from 'react';
import { iniciarDivisorCircuito } from '@/lib/efeitos/circuitoDivisor';

export default function DivisorCircuito({ texto, semente = 0 }) {
    const canvasRef = useRef(null);
    useEffect(() => iniciarDivisorCircuito(canvasRef.current, semente), [semente]);
    return (
        <div className="circuito-divisor" aria-hidden="true">
            <canvas className="canvas-circuito-divisor" ref={canvasRef} />
            <span className="circuito-divisor__tag">{texto}</span>
        </div>
    );
}
