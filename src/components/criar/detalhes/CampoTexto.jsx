'use client';

import { useFicha } from '@/context/FichaContext';

/** Campo ligado direto ao rascunho (salva enquanto digita). */
export default function CampoTexto({ campo, rotulo, placeholder, multilinha = false, obrigatorio = false, dica, maxLength = 400 }) {
    const { rascunho, definirDetalhe } = useFicha();
    const id = `campo-${campo}`;
    const valor = rascunho.detalhes[campo] || '';
    const props = {
        id,
        value: valor,
        placeholder,
        maxLength,
        onChange: e => definirDetalhe(campo, e.target.value),
        'aria-required': obrigatorio || undefined
    };

    return (
        <div className={`campo-grupo${obrigatorio && !valor.trim() ? ' campo-grupo--pendente' : ''}`}>
            <label htmlFor={id}>
                {rotulo}
                {obrigatorio && <span className="campo-obrigatorio"> *</span>}
            </label>
            {multilinha ? <textarea rows={4} {...props} /> : <input type="text" {...props} />}
            {dica && <small className="campo-dica">{dica}</small>}
        </div>
    );
}
