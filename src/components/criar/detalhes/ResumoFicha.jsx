'use client';

import { useFicha } from '@/context/FichaContext';
import { ATRIBUTOS, formatarModificador } from '@/data/atributos';
import { CONHECIMENTOS } from '@/data/conhecimentos';
import { TRACOS } from '@/data/tracos';
import { EQUIPAMENTOS } from '@/data/equipamentos';
import { tr } from '@/lib/idioma';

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
                <span>{tr('IDENTIDADE & PROGRESSÃO', 'IDENTITY & PROGRESSION')}</span>
                <strong>{d.heroName.trim() || tr('Herói sem nome', 'Unnamed hero')}</strong>
                <small>
                    {tr('Jogador', 'Player')}: {d.player.trim() || tr('Não informado', 'Not set')} • {resumo.tier.nome} • {resumo.paxGasto}/{resumo.tier.paxTotal} PAX ({tr('disp.', 'avail.')}: {resumo.paxDisponivel})
                </small>
                <small>
                    {resumo.planeta ? `${resumo.planeta.especie} (${resumo.planeta.planeta})` : tr('Espécie não definida', 'Species not set')} • {resumo.arquetipo.nome}
                </small>
            </div>
            <div className="resumo-bloco">
                <span>{tr('ATRIBUTOS & COMBATE', 'ATTRIBUTES & COMBAT')}</span>
                <strong>{ATRIBUTOS.map(a => `${a.sigla} ${formatarModificador(resumo.totaisAtributos[a.id])}`).join(' | ')}</strong>
                <small>
                    {tr('Energia', 'Energy')} {resumo.energiaMax} • {tr('Defesa', 'Defense')} {resumo.defesaPassiva} • {tr('Bloqueio', 'Block')} {resumo.bloqueioAtivo} • {tr('Esquiva', 'Dodge')} {resumo.esquivaAtiva} • {tr('Iniciativa', 'Initiative')} {resumo.iniciativa} •
                    {tr(' Dado', ' Die')} {resumo.tier.dadoDano} • {tr('Pontos de Herói', 'Hero Points')} {resumo.pontosHeroi}
                </small>
            </div>
            <div className="resumo-bloco">
                <span>{tr('ESPÉCIE, ARQUÉTIPO & EVOLUÇÃO', 'SPECIES, ARCHETYPE & EVOLUTION')}</span>
                <strong>{resumo.planeta ? resumo.bio.percepcaoUnica.titulo : tr('Percepção definida pela espécie', 'Perception set by species')}</strong>
                <small>{tr('Caminho', 'Path')}: {resumo.caminho?.titulo || '—'} • {tr('Aptidões', 'Aptitudes')}: {resumo.idsAptidoes.length || tr('nenhuma', 'none')}</small>
                <small>{tr('Habilidades', 'Abilities')}: {rascunho.origem.habilidadesArquetipo.length ? resumo.arquetipo.habilidades.filter(h => rascunho.origem.habilidadesArquetipo.includes(h.chave)).map(h => h.nome).join(', ') : '—'}</small>
            </div>
            <div className="resumo-bloco">
                <span>{tr('CONHECIMENTOS, TRAÇOS & EQUIPAMENTOS', 'SKILLS, TRAITS & GEAR')}</span>
                <strong>{tr('Conhecimentos', 'Skills')} ({con.length}): {con.join(', ') || tr('nenhum', 'none')}</strong>
                <small>{tr('Traços', 'Traits')} ({tra.length}): {tra.join(', ') || tr('nenhum', 'none')}</small>
                <small>{tr('Equipamentos', 'Gear')} ({equ.length}): {equ.join(', ') || tr('nenhum', 'none')}</small>
            </div>
        </div>
    );
}
