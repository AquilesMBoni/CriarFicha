'use client';

import { useFicha } from '@/context/FichaContext';
import { ATRIBUTOS, formatarModificador } from '@/data/atributos';
import { CONHECIMENTOS } from '@/data/conhecimentos';
import { TRACOS } from '@/data/tracos';
import { EQUIPAMENTOS } from '@/data/equipamentos';

const nomes = (ids, lista) => ids.map(id => lista.find(i => i.id === id)?.nome).filter(Boolean);

/** Síntese ao vivo do dossiê — tudo o que vai para o Hero Record. */
export default function ResumoFicha() {
    const { rascunho, resumo } = useFicha();
    const d = rascunho.detalhes;
    const con = nomes(rascunho.conhecimentos, CONHECIMENTOS);
    const tra = nomes(rascunho.tracos, TRACOS);
    const equ = nomes(rascunho.equipamentos, EQUIPAMENTOS);

    return (
        <div className="resumo-grid">
            <div className="resumo-bloco">
                <span>IDENTIDADE &amp; PROGRESSÃO</span>
                <strong>{d.heroName.trim() || 'Herói sem nome'}</strong>
                <small>
                    Jogador: {d.player.trim() || 'Não informado'} • {resumo.tier.nome} • {resumo.paxGasto}/{resumo.tier.paxTotal} PAX (disp.: {resumo.paxDisponivel})
                </small>
                <small>
                    {resumo.planeta ? `${resumo.planeta.especie} (${resumo.planeta.planeta})` : 'Espécie não definida'} • {resumo.arquetipo.nome}
                </small>
            </div>
            <div className="resumo-bloco">
                <span>ATRIBUTOS &amp; COMBATE</span>
                <strong>{ATRIBUTOS.map(a => `${a.sigla} ${formatarModificador(resumo.totaisAtributos[a.id])}`).join(' | ')}</strong>
                <small>
                    Energia {resumo.energiaMax} • Defesa {resumo.defesaPassiva} • Bloqueio {resumo.bloqueioAtivo} • Esquiva {resumo.esquivaAtiva} • Iniciativa {resumo.iniciativa} •
                    Dado {resumo.tier.dadoDano} • Pontos de Herói {resumo.pontosHeroi}
                </small>
            </div>
            <div className="resumo-bloco">
                <span>ESPÉCIE, ARQUÉTIPO &amp; EVOLUÇÃO</span>
                <strong>{resumo.planeta ? resumo.bio.percepcaoUnica.titulo : 'Percepção definida pela espécie'}</strong>
                <small>Caminho: {resumo.caminho?.titulo || '—'} • Aptidões: {resumo.idsAptidoes.length || 'nenhuma'}</small>
                <small>Habilidades: {rascunho.origem.habilidadesArquetipo.length ? rascunho.origem.habilidadesArquetipo.map(h => h.split(' (')[0]).join(', ') : '—'}</small>
            </div>
            <div className="resumo-bloco">
                <span>CONHECIMENTOS, TRAÇOS &amp; EQUIPAMENTOS</span>
                <strong>Conhecimentos ({con.length}): {con.join(', ') || 'nenhum'}</strong>
                <small>Traços ({tra.length}): {tra.join(', ') || 'nenhum'}</small>
                <small>Equipamentos ({equ.length}): {equ.join(', ') || 'nenhum'}</small>
            </div>
        </div>
    );
}
