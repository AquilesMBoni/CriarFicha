'use client';

import { createContext, forwardRef, useContext, useEffect, useState } from 'react';
import { asset } from '@/lib/asset';
import { obterLogoRecortada } from '@/lib/pdf/logo';
import {
    ATRIBUTOS_FICHA,
    CONDICOES_FICHA,
    REFERENCIA_TIERS,
    SKILLS_FICHA,
    TOTAL_LINHAS_APTIDOES,
    TOTAL_LINHAS_HABILIDADES,
    TOTAL_SLOTS_TRACOS
} from '@/lib/pdf/referencias';
import { tr } from '@/lib/idioma';

const TIERS_ORDEM = ['D', 'C', 'B', 'A', 'S'];

/* Contexto interno: os campos leem valores/checks sem serem recriados a cada render */
const FolhaContext = createContext(null);

function E({ campo, className, style, tag: Tag = 'div' }) {
    const { valores } = useContext(FolhaContext);
    return (
        <Tag className={className} style={style} contentEditable suppressContentEditableWarning data-campo={campo} spellCheck={false}>
            {valores[campo] ?? ''}
        </Tag>
    );
}

function Check({ chave }) {
    const { checks, aoCheck } = useContext(FolhaContext);
    return <input type="checkbox" data-check={chave} checked={Boolean(checks[chave])} onChange={e => aoCheck(chave, e.target.checked)} />;
}

function Logo() {
    const { logo } = useContext(FolhaContext);
    return (
        <div className="hr-logo-box">
            <img src={logo} alt="Ben 10 Beyond" />
            <span className="hr-logo-sub">HERO RECORD</span>
        </div>
    );
}

/** Valores iniciais de cada campo da folha, a partir da ficha salva. */
export function valoresIniciais(f) {
    const v = {
        hero_name: f.heroName,
        species: f.especie,
        player: f.player,
        homeworld: f.planetaNatal,
        total_pax: f.paxTotal,
        spent_pax: f.paxGasto,
        avail_pax: f.paxDisponivel,
        max_energy: f.energiaMax,
        current_energy: f.energiaAtual,
        passive_defense: f.defesaPassiva,
        active_block: f.bloqueioAtivo,
        active_dodge: f.esquivaAtiva,
        attack_bonus: f.bonusAtaque,
        damage_die: f.dadoDano,
        damage_reduct: f.reducaoDano,
        action_points: f.pontosAcao || '3/Turno',
        status_tracking: f.statusTracking,
        hero_points: f.pontosHeroi,
        unique_perception: f.percepcaoUnica,
        species_complication: f.complicacaoEspecie,
        evolution_path: f.caminhoEvolutivo,
        archetype_name: f.arquetipo?.nome,
        archetype_flaw: f.arquetipo?.falha,
        archetype_bonus: f.arquetipo?.bonus,
        p2_hero_name: f.heroName,
        primary_weapon: f.armaPrimaria,
        armor_suit: f.armadura,
        gadgets_ammo: f.gadgets,
        campaign_org: f.organizacao,
        motivation: f.motivacao,
        key_relationships: f.relacionamentosChave
    };
    ATRIBUTOS_FICHA.forEach(a => (v[`attr_${a.key}`] = f.atributos?.[a.key] ?? 0));
    for (let i = 0; i < TOTAL_SLOTS_TRACOS; i++) {
        const t = f.tracos?.[i];
        v[`traco_${i}`] = t ? `${t.nome} (${t.custo} PAX)` : '';
    }
    for (let i = 0; i < TOTAL_LINHAS_HABILIDADES; i++) v[`arq_hab_${i}`] = f.arquetipo?.habilidades?.[i] || '';
    for (let i = 0; i < TOTAL_LINHAS_APTIDOES; i++) {
        const a = f.aptidoesEvolutivas?.[i] || {};
        v[`apt_nome_${i}`] = a.nome || '';
        v[`apt_grau_${i}`] = a.grau || '';
        v[`apt_pax_${i}`] = a.pax !== undefined && a.pax !== '' ? `${a.pax} PAX` : '';
        v[`apt_notas_${i}`] = a.notas || '';
    }
    return v;
}

export function checksIniciais(f) {
    const c = {};
    CONDICOES_FICHA.forEach(cond => (c[`cond_${cond.id}`] = Boolean(f.condicoes?.[cond.id])));
    const skills = new Set(f.conhecimentosIds || []);
    SKILLS_FICHA.forEach(s => (c[`skill_${s.id}`] = skills.has(s.id)));
    return c;
}

/**
 * Hero Record editável (2 páginas). Os textos usam contentEditable e as
 * marcações são checkboxes — o PDF lê exatamente o que está na tela.
 * As edições são salvas na sessão ao sair de cada campo.
 */
const FolhaHeroRecord = forwardRef(function FolhaHeroRecord({ ficha, aoEditar }, ref) {
    const [logo, setLogo] = useState(asset('/img/logo_pdf.webp'));
    useEffect(() => {
        obterLogoRecortada().then(l => l && setLogo(l.dataUrl));
    }, []);

    const valores = { ...valoresIniciais(ficha), ...(ficha.edicoes || {}) };
    const checks = { ...checksIniciais(ficha), ...(ficha.checks || {}) };
    const tier = String(ficha.tier || 'D').toUpperCase();

    const salvarCampo = e => {
        const campo = e.target.dataset?.campo;
        if (!campo) return;
        const texto = e.target.innerText.trim();
        if (String(valores[campo] ?? '') !== texto) aoEditar({ edicoes: { ...(ficha.edicoes || {}), [campo]: texto } });
    };

    const aoCheck = (chave, marcado) => aoEditar({ checks: { ...(ficha.checks || {}), [chave]: marcado } });

    return (
        <FolhaContext.Provider value={{ valores, checks, aoCheck, logo }}>
        <div id="folha-ficha-oficial" className="folha-ficha-oficial" ref={ref} onBlur={salvarCampo}>
            {/* ===== PÁGINA 1 ===== */}
            <article className="hr-pagina">
                <header className="hr-cabecalho">
                    <Logo />
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('HERO IDENTITY (IDENTIDADE DO HERÓI)', 'HERO IDENTITY')}</span>
                        </div>
                        <div className="hr-identidade-grid">
                            {[
                                ['hero_name', tr('Hero Name (Nome do Herói):', 'Hero Name:')],
                                ['species', tr('Species (Espécie):', 'Species:')],
                                ['player', tr('Player (Jogador):', 'Player:')],
                                ['homeworld', tr('Homeworld (Planeta Natal):', 'Homeworld:')]
                            ].map(([campo, rotulo]) => (
                                <div className="hr-campo-inline" key={campo}>
                                    <label>{rotulo}</label>
                                    <E campo={campo} />
                                </div>
                            ))}
                        </div>
                    </section>
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('PROGRESSION (PROGRESSÃO)', 'PROGRESSION')}</span>
                        </div>
                        <div className="hr-prog-corpo">
                            <div className="hr-tiers-row">
                                <span className="lbl">TIER:</span>
                                {TIERS_ORDEM.map(t => (
                                    <span key={t} className={`hr-tier-badge${t === tier ? ' ativo' : ''}`}>
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <div className="hr-pax-triple">
                                {[
                                    ['total_pax', 'TOTAL PAX', ''],
                                    ['spent_pax', 'SPENT PAX', ''],
                                    ['avail_pax', 'AVAIL. PAX', ' hr-stat-box--destaque']
                                ].map(([campo, rotulo, extra]) => (
                                    <div className={`hr-stat-box${extra}`} key={campo}>
                                        <span>{rotulo}</span>
                                        <E campo={campo} tag="strong" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </header>

                <div className="hr-row-2">
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>ATTRIBUTES (Base 0)</span>
                        </div>
                        <div className="hr-attr-lista">
                            {ATRIBUTOS_FICHA.map(a => (
                                <div className="hr-attr-item" key={a.key}>
                                    <span>{a.label}</span>
                                    <E campo={`attr_${a.key}`} className="hr-attr-val" />
                                </div>
                            ))}
                        </div>
                        <div className="hr-attr-nota">{tr('+1 por PAX até o limite do Tier', '+1 per PAX up to the Tier cap')}</div>
                    </section>

                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('COMBAT & VITALS (COMBATE & VITAIS)', 'COMBAT & VITALS')}</span>
                        </div>
                        <div className="hr-vitals-corpo">
                            <div className="hr-vitals-top">
                                {[
                                    ['max_energy', 'MAX ENERGY', ''],
                                    ['current_energy', 'CURRENT ENERGY', ' hr-stat-box--destaque'],
                                    ['passive_defense', 'PASSIVE DEFENSE', ''],
                                    ['active_block', 'ACTIVE BLOCK', ''],
                                    ['active_dodge', 'ACTIVE DODGE', '']
                                ].map(([campo, rotulo, extra]) => (
                                    <div className={`hr-stat-box${extra}`} key={campo}>
                                        <span>{rotulo}</span>
                                        <E campo={campo} tag="strong" />
                                    </div>
                                ))}
                            </div>
                            <div className="hr-vitals-mid">
                                {[
                                    ['attack_bonus', 'ATTACK BONUS', ''],
                                    ['damage_die', 'DAMAGE DIE', ''],
                                    ['damage_reduct', 'DAMAGE REDUCT (DR)', ''],
                                    ['action_points', 'ACTION POINTS', ' hr-stat-box--destaque']
                                ].map(([campo, rotulo, extra]) => (
                                    <div className={`hr-stat-box${extra}`} key={campo}>
                                        <span>{rotulo}</span>
                                        <E campo={campo} tag="strong" />
                                    </div>
                                ))}
                            </div>
                            <div className="hr-status-row">
                                <div className="hr-stat-box" style={{ textAlign: 'left', padding: '4px 7px' }}>
                                    <span>STATUS TRACKING</span>
                                    <E campo="status_tracking" tag="strong" style={{ fontSize: '0.8rem' }} />
                                </div>
                                <div className="hr-stat-box hr-stat-box--destaque">
                                    <span>HERO POINTS</span>
                                    <E campo="hero_points" tag="strong" />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('CONDITIONS (CONDIÇÕES)', 'CONDITIONS')}</span>
                        </div>
                        <div className="hr-condicoes-lista">
                            {CONDICOES_FICHA.map(c => (
                                <div className="hr-cond-card" key={c.id}>
                                    <label>
                                        <Check chave={`cond_${c.id}`} />
                                        <span>{c.titulo}</span>
                                    </label>
                                    <small>{c.efeito}</small>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="hr-row-3">
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('SPECIES PROFILE (PERFIL DA ESPÉCIE)', 'SPECIES PROFILE')}</span>
                        </div>
                        <div className="hr-stack-campos">
                            {[
                                ['unique_perception', tr('Unique Perception (Percepção Única)', 'Unique Perception')],
                                ['species_complication', 'Complication (Trigger for 1 Hero Point)'],
                                ['evolution_path', tr('Evolution Path (Caminho Evolutivo)', 'Evolution Path')]
                            ].map(([campo, rotulo]) => (
                                <div className="hr-campo-box" key={campo}>
                                    <label>{rotulo}</label>
                                    <E campo={campo} className="hr-editable" />
                                </div>
                            ))}
                        </div>
                    </section>
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('ARCHETYPE (ARQUÉTIPO)', 'ARCHETYPE')}</span>
                        </div>
                        <div className="hr-stack-campos">
                            {[
                                ['archetype_name', tr('Archetype Name (Nome do Arquétipo):', 'Archetype Name:')],
                                ['archetype_flaw', tr('Archetype Flaw/Code (Falha / Código)', 'Archetype Flaw/Code')],
                                ['archetype_bonus', tr('Archetype Bonus (Bônus do Arquétipo)', 'Archetype Bonus')]
                            ].map(([campo, rotulo]) => (
                                <div className="hr-campo-box" key={campo}>
                                    <label>{rotulo}</label>
                                    <E campo={campo} className="hr-editable" />
                                </div>
                            ))}
                            <div className="hr-campo-box">
                                <label>Archetype Abilities (Tier D: 2, Tier B: 3, Tier S: 4)</label>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                                    {Array.from({ length: TOTAL_LINHAS_HABILIDADES }, (_, i) => (
                                        <E key={i} campo={`arq_hab_${i}`} className="hr-traco-slot" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="hr-row-4">
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('SKILLS (CONHECIMENTOS)', 'SKILLS')}</span>
                            <small>{tr('4 PAX CADA', '4 PAX EACH')}</small>
                        </div>
                        <div className="hr-skills-grid">
                            {SKILLS_FICHA.map(s => (
                                <label className="hr-skill-check" key={s.id}>
                                    <Check chave={`skill_${s.id}`} />
                                    <span>{s.label}</span>
                                </label>
                            ))}
                        </div>
                    </section>
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('TRAITS (TRAÇOS)', 'TRAITS')}</span>
                            <small>{tr('BÁSICO: 2 | INTERM.: 4 | AVANÇ.: 6 PAX', 'BASIC: 2 | INTERM.: 4 | ADV.: 6 PAX')}</small>
                        </div>
                        <div className="hr-tracos-lista">
                            {Array.from({ length: TOTAL_SLOTS_TRACOS }, (_, i) => (
                                <E key={i} campo={`traco_${i}`} className="hr-traco-slot" />
                            ))}
                        </div>
                    </section>
                </div>

                <footer className="hr-rodape">
                    <span>BEN 10 BEYOND: THE ROLEPLAYING GAME — HERO RECORD</span>
                    <span>{tr('PÁGINA 01 / 02', 'PAGE 01 / 02')}</span>
                </footer>
            </article>

            {/* ===== PÁGINA 2 ===== */}
            <article className="hr-pagina">
                <header className="hr-cabecalho hr-cabecalho--p2">
                    <Logo />
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('HERO NAME (NOME DO HERÓI)', 'HERO NAME')}</span>
                        </div>
                        <div className="hr-stack-campos" style={{ justifyContent: 'center' }}>
                            <div className="hr-campo-box">
                                <E campo="p2_hero_name" className="hr-editable" style={{ fontSize: '1rem', fontWeight: 800 }} />
                            </div>
                        </div>
                    </section>
                </header>

                <section className="hr-bloco">
                    <div className="hr-bloco-header">
                        <span>{tr('EVOLUTIONARY APTITUDES & MUTATIONS (APTIDÕES EVOLUTIVAS & MUTAÇÕES)', 'EVOLUTIONARY APTITUDES & MUTATIONS')}</span>
                    </div>
                    <div className="hr-aptidoes-sub">
                        {tr(
                            'CREATIVE USES (Grade 0): Permissões biológicas fora de combate por 0 Energia.  |  GRADE COSTS: Custo de Energia igual ao Grau ativado (1 a 5).',
                            'CREATIVE USES (Grade 0): Biological permissions outside combat for 0 Energy.  |  GRADE COSTS: Energy cost equals the activated Grade (1-5).'
                        )}
                    </div>
                    <table className="hr-tabela">
                        <thead>
                            <tr>
                                <th style={{ width: '28%' }}>APTITUDE NAME</th>
                                <th style={{ width: '15%' }}>GRADE UNLOCK</th>
                                <th style={{ width: '10%' }}>PAX</th>
                                <th style={{ width: '47%' }}>KEY ABILITIES / NOTES</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.from({ length: TOTAL_LINHAS_APTIDOES }, (_, i) => (
                                <tr key={i}>
                                    <E tag="td" campo={`apt_nome_${i}`} />
                                    <E tag="td" campo={`apt_grau_${i}`} />
                                    <E tag="td" campo={`apt_pax_${i}`} />
                                    <E tag="td" campo={`apt_notas_${i}`} />
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <div className="hr-row-3">
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('WEAPONS & GEAR (ARMAS & EQUIPAMENTOS)', 'WEAPONS & GEAR')}</span>
                        </div>
                        <div className="hr-stack-campos">
                            {[
                                ['primary_weapon', 'Plumber Proto-Tool / Primary Weapon', 46],
                                ['armor_suit', 'Armor / Protective Suit', 46],
                                ['gadgets_ammo', 'Gadgets & Special Ammunition (Track Charges / Ammo Die)', 54]
                            ].map(([campo, rotulo, alt]) => (
                                <div className="hr-campo-box" key={campo}>
                                    <label>{rotulo}</label>
                                    <E campo={campo} className="hr-editable" style={{ minHeight: alt }} />
                                </div>
                            ))}
                        </div>
                    </section>
                    <section className="hr-bloco">
                        <div className="hr-bloco-header">
                            <span>{tr('BACKGROUND & CONTACT (ANTECEDENTES & CONTATO)', 'BACKGROUND & CONTACT')}</span>
                        </div>
                        <div className="hr-stack-campos">
                            {[
                                ['campaign_org', 'Campaign Framework / Organization', 46],
                                ['motivation', 'Motivation (Why are you out here?)', 46],
                                ['key_relationships', 'Key Relationships (Family, Mentors, Rivals)', 54]
                            ].map(([campo, rotulo, alt]) => (
                                <div className="hr-campo-box" key={campo}>
                                    <label>{rotulo}</label>
                                    <E campo={campo} className="hr-editable" style={{ minHeight: alt }} />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <section className="hr-bloco">
                    <div className="hr-bloco-header">
                        <span>TIER PROGRESSION REFERENCE (GM TOOL)</span>
                    </div>
                    <table className="hr-tabela hr-tabela--ref">
                        <thead>
                            <tr>
                                {['Tier', 'Total PAX', 'Base Energy', 'Base Def', 'Atk Bonus', 'Dmg Die', 'Aptitude Max'].map(c => (
                                    <th key={c}>{c}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {REFERENCIA_TIERS.map(linha => (
                                <tr key={linha[0]}>
                                    {linha.map((v, i) => (
                                        <td key={i}>{v}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>

                <footer className="hr-rodape">
                    <span>BEN 10 BEYOND: THE ROLEPLAYING GAME — HERO RECORD</span>
                    <span>{tr('PÁGINA 02 / 02', 'PAGE 02 / 02')}</span>
                </footer>
            </article>
        </div>
        </FolhaContext.Provider>
    );
});

export default FolhaHeroRecord;
