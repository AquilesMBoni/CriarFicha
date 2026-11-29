/* =========================================================
   PDF EDITÁVEL (ACROFORM) DO HERO RECORD — 2 PÁGINAS A4
   Lê os valores direto da folha na tela (campos [data-campo] e
   caixas [data-check]), então tudo o que foi editado lá vai junto.
   pdf-lib e fontkit são carregados sob demanda (só ao clicar).
========================================================= */
import { obterLogoRecortada } from './logo';
import {
    ATRIBUTOS_FICHA,
    CONDICOES_FICHA,
    REFERENCIA_TIERS,
    SKILLS_FICHA,
    TOTAL_LINHAS_APTIDOES,
    TOTAL_LINHAS_HABILIDADES,
    TOTAL_SLOTS_TRACOS
} from './referencias';

const TIERS_ORDEM = ['D', 'C', 'B', 'A', 'S'];

/* As fontes padrão do PDF não têm todos os caracteres Unicode */
function sanitizarParaFontePadrao(valor) {
    return String(valor ?? '')
        .replace(/✳/g, '*')
        .replace(/[•·]/g, '-')
        .replace(/[—–−]/g, '-')
        .replace(/[“”]/g, '"')
        .replace(/[‘’]/g, "'")
        .replace(/[^\x09\x0A\x0D\x20-\x7E\x80-\xFF]/g, '');
}

function encontrarUrlFonteNoCss(nomeFamilia) {
    const alvo = nomeFamilia.toLowerCase();
    for (const sheet of Array.from(document.styleSheets)) {
        let regras;
        try {
            regras = sheet.cssRules;
        } catch {
            continue; /* folhas de outro domínio sem CORS */
        }
        for (const regra of Array.from(regras || [])) {
            if (regra.type !== CSSRule.FONT_FACE_RULE) continue;
            const familia = (regra.style.getPropertyValue('font-family') || '').replace(/['"]/g, '').trim().toLowerCase();
            if (familia !== alvo) continue;
            const m = (regra.style.getPropertyValue('src') || '').match(/url\(['"]?([^'")]+)['"]?\)/i);
            if (m?.[1]) return new URL(m[1], sheet.href || window.location.href).href;
        }
    }
    return null;
}

async function carregarFontes(pdfDoc, StandardFonts, fontkit) {
    let fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    let fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    let usouCustomizada = false;
    try {
        pdfDoc.registerFontkit(fontkit);
        const urlGalpon = encontrarUrlFonteNoCss('Galpon');
        const urlGrobold = encontrarUrlFonteNoCss('Grobold');
        if (urlGalpon) {
            const r = await fetch(urlGalpon);
            if (r.ok) {
                fontRegular = await pdfDoc.embedFont(await r.arrayBuffer(), { subset: false });
                usouCustomizada = true;
            }
        }
        if (urlGrobold) {
            const r = await fetch(urlGrobold);
            if (r.ok) {
                fontBold = await pdfDoc.embedFont(await r.arrayBuffer(), { subset: false });
                usouCustomizada = true;
            }
        } else if (usouCustomizada) {
            fontBold = fontRegular;
        }
    } catch (erro) {
        console.warn('Fallback para Helvetica no PDF:', erro);
    }
    return { fontRegular, fontBold, usouCustomizada };
}

/**
 * Gera e baixa o PDF.
 * @param raiz  elemento que contém a folha (para ler os campos)
 * @param tier  letra do Tier ativo (marca o círculo no cabeçalho)
 */
export async function gerarPdfHeroRecord({ raiz, tier, nomePadrao = 'Hero_Record' }) {
    const [{ PDFDocument, StandardFonts, rgb, TextAlignment }, fontkitModulo] = await Promise.all([import('pdf-lib'), import('@pdf-lib/fontkit')]);
    const fontkit = fontkitModulo.default || fontkitModulo;

    const lerCampoTela = chave => raiz.querySelector(`[data-campo="${chave}"]`)?.innerText.trim() || '';
    const lerCheckTela = chave => Boolean(raiz.querySelector(`[data-check="${chave}"]`)?.checked);

    const pdfDoc = await PDFDocument.create();
    const form = pdfDoc.getForm();

    const [{ fontRegular, fontBold, usouCustomizada }, logoRecortada] = await Promise.all([carregarFontes(pdfDoc, StandardFonts, fontkit), obterLogoRecortada()]);

    let logoPdfEmbedded = null;
    if (logoRecortada) {
        const bytes = await fetch(logoRecortada.dataUrl).then(r => r.arrayBuffer());
        logoPdfEmbedded = { image: await pdfDoc.embedPng(bytes), width: logoRecortada.width, height: logoRecortada.height };
    }

    const fmt = txt => (usouCustomizada ? String(txt ?? '') : sanitizarParaFontePadrao(txt));

    const corPreto = rgb(0.04, 0.07, 0.04);
    const corVerdeNeon = rgb(0.725, 1.0, 0.208);
    const corFundoClaro = rgb(0.96, 0.98, 0.95);
    const corDestaqueTotal = rgb(0.90, 0.97, 0.83);
    const corBranco = rgb(1, 1, 1);
    const corCinza = rgb(0.32, 0.38, 0.32);

    const W = 595.28;
    const H = 841.89;
    const M = 24;
    const UW = W - M * 2; // 547.28

    const criarTextoCampo = (page, nome, { x, y, w, h, valor = '', fontSize = 8.5, multiline = false, align = 'left', bg = corBranco }) => {
        const tf = form.createTextField(nome);
        if (multiline) tf.enableMultiline();
        tf.setText(fmt(valor));
        if (align === 'center') tf.setAlignment(TextAlignment.Center);
        tf.addToPage(page, {
            x,
            y,
            width: w,
            height: h,
            borderWidth: 1,
            borderColor: corPreto,
            backgroundColor: bg,
            textColor: corPreto,
            font: fontRegular
        });
        tf.setFontSize(fontSize);
        return tf;
    };

    const criarCheckCampo = (page, nome, { x, y, size = 10, marcado = false }) => {
        const cb = form.createCheckBox(nome);
        if (marcado) cb.check();
        cb.addToPage(page, {
            x,
            y,
            width: size,
            height: size,
            borderWidth: 1.1,
            borderColor: corPreto,
            backgroundColor: corBranco,
            textColor: corPreto
        });
        return cb;
    };

    const desenharBloco = (page, { x, y, w, h, titulo, subtitulo = '' }) => {
        page.drawRectangle({
            x,
            y,
            width: w,
            height: h,
            borderWidth: 1.4,
            borderColor: corPreto,
            color: corBranco
        });
        const headerH = 16;
        page.drawRectangle({
            x,
            y: y + h - headerH,
            width: w,
            height: headerH,
            color: corPreto
        });
        page.drawText(fmt(titulo), {
            x: x + 5,
            y: y + h - 11.5,
            size: 7.8,
            font: fontBold,
            color: corVerdeNeon
        });
        if (subtitulo) {
            const subW = fontBold.widthOfTextAtSize(fmt(subtitulo), 6.8);
            page.drawText(fmt(subtitulo), {
                x: x + w - subW - 5,
                y: y + h - 11.2,
                size: 6.8,
                font: fontBold,
                color: corBranco
            });
        }
    };

    const desenharLogoNaCaixa = (page, { x, y, w, h }) => {
        page.drawRectangle({ x, y, width: w, height: h, color: corPreto });
        if (logoPdfEmbedded) {
            const escala = Math.min((w - 8) / logoPdfEmbedded.width, (h - 18) / logoPdfEmbedded.height);
            const drawW = logoPdfEmbedded.width * escala;
            const drawH = logoPdfEmbedded.height * escala;
            page.drawImage(logoPdfEmbedded.image, {
                x: x + (w - drawW) / 2,
                y: y + 14 + (h - 18 - drawH) / 2,
                width: drawW,
                height: drawH
            });
        } else {
            page.drawText('BEN 10 BEYOND', { x: x + 8, y: y + h / 2, size: 12, font: fontBold, color: corVerdeNeon });
        }
        page.drawText('HERO RECORD', { x: x + w / 2 - 28, y: y + 4, size: 7.5, font: fontBold, color: corVerdeNeon });
    };

    /* =====================================================
       PÁGINA 1 — HERO RECORD (EXATA À FICHA OFICIAL)
    ===================================================== */
    const p1 = pdfDoc.addPage([W, H]);

    // 1. Cabeçalho (y = 738 .. 818)
    const cabY = 738;
    const cabH = 80;
    const logoW = 128;
    const idX = M + logoW + 6;
    const idW = 248;
    const progX = idX + idW + 6;
    const progW = UW - logoW - idW - 12;

    desenharLogoNaCaixa(p1, { x: M, y: cabY, w: logoW, h: cabH });

    desenharBloco(p1, { x: idX, y: cabY, w: idW, h: cabH, titulo: 'HERO IDENTITY' });
    const idHalf = (idW - 14) / 2;
    p1.drawText('Hero Name:', { x: idX + 5, y: cabY + 53, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'hero_name', { x: idX + 5, y: cabY + 35, w: idHalf, h: 16, valor: lerCampoTela('hero_name'), fontSize: 8 });

    p1.drawText('Species:', { x: idX + 9 + idHalf, y: cabY + 53, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'species', { x: idX + 9 + idHalf, y: cabY + 35, w: idHalf, h: 16, valor: lerCampoTela('species'), fontSize: 8 });

    p1.drawText('Player:', { x: idX + 5, y: cabY + 23, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'player', { x: idX + 5, y: cabY + 5, w: idHalf, h: 16, valor: lerCampoTela('player'), fontSize: 8 });

    p1.drawText('Homeworld:', { x: idX + 9 + idHalf, y: cabY + 23, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'homeworld', { x: idX + 9 + idHalf, y: cabY + 5, w: idHalf, h: 16, valor: lerCampoTela('homeworld'), fontSize: 8 });

    desenharBloco(p1, { x: progX, y: cabY, w: progW, h: cabH, titulo: 'PROGRESSION' });
    p1.drawText('TIER:', { x: progX + 6, y: cabY + 46, size: 7.5, font: fontBold, color: corPreto });
    const tierAtivo = String(tier || 'D').toUpperCase();
    TIERS_ORDEM.forEach((letra, i) => {
        const cx = progX + 42 + i * 23;
        const cy = cabY + 49;
        const ativo = letra === tierAtivo;
        p1.drawCircle({ x: cx, y: cy, size: 8, color: ativo ? corPreto : corBranco, borderWidth: 1.1, borderColor: corPreto });
        p1.drawText(letra, { x: cx - 2.8, y: cy - 2.8, size: 7.5, font: fontBold, color: ativo ? corVerdeNeon : corPreto });
    });

    const paxBoxW = (progW - 16) / 3;
    [
        { lbl: 'TOTAL PAX', nome: 'total_pax', bg: corFundoClaro },
        { lbl: 'SPENT PAX', nome: 'spent_pax', bg: corFundoClaro },
        { lbl: 'AVAIL. PAX', nome: 'avail_pax', bg: corDestaqueTotal }
    ].forEach((pb, i) => {
        const bx = progX + 5 + i * (paxBoxW + 3);
        p1.drawText(pb.lbl, { x: bx + 2, y: cabY + 26, size: 5.8, font: fontBold, color: corCinza });
        criarTextoCampo(p1, pb.nome, { x: bx, y: cabY + 5, w: paxBoxW, h: 18, valor: lerCampoTela(pb.nome), align: 'center', bg: pb.bg });
    });

    // 2. Linha 2: ATTRIBUTES | COMBAT & VITALS | CONDITIONS (y = 534 .. 730)
    const r2Top = 730;
    const r2Bot = 534;
    const r2H = r2Top - r2Bot; // 196
    const c1W = 148;
    const c2X = M + c1W + 6;
    const c2W = 245;
    const c3X = c2X + c2W + 6;
    const c3W = UW - c1W - c2W - 12;

    // Col 1: ATTRIBUTES (Base 0)
    desenharBloco(p1, { x: M, y: r2Bot, w: c1W, h: r2H, titulo: 'ATTRIBUTES (Base 0)' });
    ATRIBUTOS_FICHA.forEach((attr, idx) => {
        const ry = r2Top - 40 - idx * 25;
        p1.drawText(fmt(attr.label), { x: M + 6, y: ry + 5, size: 7.8, font: fontBold, color: corPreto });
        criarTextoCampo(p1, `attr_${attr.key}`, {
            x: M + c1W - 36,
            y: ry,
            w: 30,
            h: 19,
            valor: lerCampoTela(`attr_${attr.key}`),
            align: 'center',
            bg: corDestaqueTotal
        });
    });
    p1.drawText('+1 per PAX up to Tier Cap', { x: M + 18, y: r2Bot + 5, size: 6.2, font: fontBold, color: corCinza });

    // Col 2: COMBAT & VITALS
    desenharBloco(p1, { x: c2X, y: r2Bot, w: c2W, h: r2H, titulo: 'COMBAT & VITALS' });
    const vTopW = (c2W - 22) / 5;
    [
        { lbl: 'MAX EN.', nome: 'max_energy', bg: corFundoClaro },
        { lbl: 'CUR. EN.', nome: 'current_energy', bg: corDestaqueTotal },
        { lbl: 'PASS. DEF', nome: 'passive_defense', bg: corFundoClaro },
        { lbl: 'ACT. BLK', nome: 'active_block', bg: corFundoClaro },
        { lbl: 'ACT. DDG', nome: 'active_dodge', bg: corFundoClaro }
    ].forEach((vb, idx) => {
        const bx = c2X + 5 + idx * (vTopW + 3);
        p1.drawText(vb.lbl, { x: bx + 2, y: r2Top - 30, size: 5.8, font: fontBold, color: corCinza });
        criarTextoCampo(p1, vb.nome, { x: bx, y: r2Top - 56, w: vTopW, h: 23, valor: lerCampoTela(vb.nome), align: 'center', bg: vb.bg });
    });

    const vMidW = (c2W - 19) / 4;
    [
        { lbl: 'ATK BONUS', nome: 'attack_bonus', bg: corFundoClaro },
        { lbl: 'DMG DIE', nome: 'damage_die', bg: corFundoClaro },
        { lbl: 'DMG RED.', nome: 'damage_reduct', bg: corFundoClaro },
        { lbl: 'ACT. PTS', nome: 'action_points', bg: corDestaqueTotal }
    ].forEach((vb, idx) => {
        const bx = c2X + 5 + idx * (vMidW + 3);
        p1.drawText(vb.lbl, { x: bx + 3, y: r2Top - 75, size: 5.8, font: fontBold, color: corCinza });
        criarTextoCampo(p1, vb.nome, { x: bx, y: r2Top - 101, w: vMidW, h: 23, valor: lerCampoTela(vb.nome), align: 'center', bg: vb.bg });
    });

    p1.drawText('STATUS TRACKING', { x: c2X + 6, y: r2Top - 120, size: 6.2, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'status_tracking', { x: c2X + 5, y: r2Bot + 8, w: c2W - 76, h: 52, valor: lerCampoTela('status_tracking'), multiline: true, fontSize: 7.8 });

    p1.drawText('HERO POINTS', { x: c2X + c2W - 64, y: r2Top - 120, size: 6.2, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'hero_points', { x: c2X + c2W - 65, y: r2Bot + 8, w: 60, h: 52, valor: lerCampoTela('hero_points'), align: 'center', fontSize: 12, bg: corDestaqueTotal });

    // Col 3: CONDITIONS
    desenharBloco(p1, { x: c3X, y: r2Bot, w: c3W, h: r2H, titulo: 'CONDITIONS' });
    CONDICOES_FICHA.forEach((cond, idx) => {
        const cy = r2Top - 68 - idx * 54;
        p1.drawRectangle({ x: c3X + 5, y: cy, width: c3W - 10, height: 46, borderWidth: 1, borderColor: corPreto, color: corFundoClaro });
        criarCheckCampo(p1, `cond_${cond.id}`, { x: c3X + 9, y: cy + 28, size: 10, marcado: lerCheckTela(`cond_${cond.id}`) });
        p1.drawText(fmt(cond.titulo), { x: c3X + 23, y: cy + 30, size: 6.6, font: fontBold, color: corPreto });
        p1.drawText(fmt(cond.efeito), { x: c3X + 9, y: cy + 11, size: 6.0, font: fontRegular, color: corCinza });
    });

    // 3. Linha 3: SPECIES PROFILE | ARCHETYPE (y = 326 .. 526)
    const r3Top = 526;
    const r3Bot = 326;
    const r3H = r3Top - r3Bot; // 200
    const halfW = (UW - 8) / 2;
    const rightColX = M + halfW + 8;

    desenharBloco(p1, { x: M, y: r3Bot, w: halfW, h: r3H, titulo: 'SPECIES PROFILE' });
    p1.drawText('Unique Perception', { x: M + 6, y: r3Top - 27, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'unique_perception', { x: M + 5, y: r3Top - 66, w: halfW - 10, h: 36, valor: lerCampoTela('unique_perception'), multiline: true, fontSize: 7.8 });

    p1.drawText('Complication (Trigger for 1 Hero Point)', { x: M + 6, y: r3Top - 80, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'species_complication', { x: M + 5, y: r3Top - 122, w: halfW - 10, h: 39, valor: lerCampoTela('species_complication'), multiline: true, fontSize: 7.8 });

    p1.drawText('Evolution Path', { x: M + 6, y: r3Top - 136, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'evolution_path', { x: M + 5, y: r3Bot + 6, w: halfW - 10, h: 52, valor: lerCampoTela('evolution_path'), multiline: true, fontSize: 7.8 });

    desenharBloco(p1, { x: rightColX, y: r3Bot, w: halfW, h: r3H, titulo: 'ARCHETYPE' });
    p1.drawText('Archetype Name:', { x: rightColX + 6, y: r3Top - 27, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'archetype_name', { x: rightColX + 5, y: r3Top - 48, w: halfW - 10, h: 18, valor: lerCampoTela('archetype_name'), fontSize: 8 });

    p1.drawText('Archetype Flaw/Code', { x: rightColX + 6, y: r3Top - 60, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'archetype_flaw', { x: rightColX + 5, y: r3Top - 83, w: halfW - 10, h: 20, valor: lerCampoTela('archetype_flaw'), fontSize: 7.6 });

    p1.drawText('Archetype Bonus', { x: rightColX + 6, y: r3Top - 95, size: 6.5, font: fontBold, color: corCinza });
    criarTextoCampo(p1, 'archetype_bonus', { x: rightColX + 5, y: r3Top - 118, w: halfW - 10, h: 20, valor: lerCampoTela('archetype_bonus'), fontSize: 7.6 });

    p1.drawText('Archetype Abilities (Tier D: 2, Tier B: 3, Tier S: 4)', { x: rightColX + 6, y: r3Top - 130, size: 6.2, font: fontBold, color: corCinza });
    for (let i = 0; i < TOTAL_LINHAS_HABILIDADES; i++) {
        const ay = r3Top - 148 - i * 16;
        criarTextoCampo(p1, `arq_hab_${i}`, { x: rightColX + 5, y: ay, w: halfW - 10, h: 14, valor: lerCampoTela(`arq_hab_${i}`), fontSize: 7.2 });
    }

    // 4. Linha 4: SKILLS (4 PAX each) & TRAITS (y = 38 .. 318)
    const r4Top = 318;
    const r4Bot = 38;
    const r4H = r4Top - r4Bot; // 280
    const skW = 285;
    const trX = M + skW + 8;
    const trW = UW - skW - 8;

    desenharBloco(p1, { x: M, y: r4Bot, w: skW, h: r4H, titulo: 'SKILLS (4 PAX each)' });
    SKILLS_FICHA.forEach((sk, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const sx = M + 8 + col * 138;
        const sy = r4Top - 44 - row * 41;
        criarCheckCampo(p1, `skill_${sk.id}`, { x: sx, y: sy, size: 11, marcado: lerCheckTela(`skill_${sk.id}`) });
        p1.drawText(fmt(sk.label), { x: sx + 15, y: sy + 2.5, size: 7.6, font: fontBold, color: corPreto });
    });

    desenharBloco(p1, { x: trX, y: r4Bot, w: trW, h: r4H, titulo: 'TRAITS', subtitulo: 'BASIC: 2 | INTERM: 4 | ADV: 6' });
    for (let i = 0; i < TOTAL_SLOTS_TRACOS; i++) {
        const ty = r4Top - 56 - i * 41;
        criarTextoCampo(p1, `traco_${i}`, {
            x: trX + 6,
            y: ty,
            w: trW - 12,
            h: 35,
            valor: lerCampoTela(`traco_${i}`),
            fontSize: 7.8,
            multiline: true,
            bg: i % 2 === 0 ? corBranco : corFundoClaro
        });
    }

    p1.drawText('BEN 10 BEYOND: THE ROLEPLAYING GAME — HERO RECORD', { x: M, y: 24, size: 7, font: fontBold, color: corCinza });
    p1.drawText('PAGE 01 / 02', { x: W - M - 52, y: 24, size: 7, font: fontBold, color: corCinza });

    /* =====================================================
       PÁGINA 2 — EVOLUTIONARY APTITUDES, GEAR, BACKGROUND & TIER REF
    ===================================================== */
    const p2 = pdfDoc.addPage([W, H]);

    desenharLogoNaCaixa(p2, { x: M, y: cabY, w: logoW, h: cabH });
    desenharBloco(p2, { x: idX, y: cabY, w: UW - logoW - 6, h: cabH, titulo: 'HERO NAME' });
    criarTextoCampo(p2, 'p2_hero_name', {
        x: idX + 8,
        y: cabY + 14,
        w: UW - logoW - 22,
        h: 36,
        valor: lerCampoTela('p2_hero_name') || lerCampoTela('hero_name'),
        fontSize: 12
    });

    // Evolutionary Aptitudes & Mutations (y = 450 .. 730)
    const aptTop = 730;
    const aptBot = 450;
    desenharBloco(p2, { x: M, y: aptBot, w: UW, h: aptTop - aptBot, titulo: 'EVOLUTIONARY APTITUDES & MUTATIONS' });
    p2.drawText(
        'CREATIVE USES (Grade 0): Biological permissions applied outside combat for 0 Energy. | GRADE COSTS: Energy Cost equals activated Grade (1-5).',
        { x: M + 6, y: aptTop - 27, size: 6.2, font: fontBold, color: corCinza }
    );

    const thY = aptTop - 42;
    p2.drawText('APTITUDE NAME', { x: M + 8, y: thY, size: 6.8, font: fontBold, color: corPreto });
    p2.drawText('GRADE UNLOCK', { x: M + 162, y: thY, size: 6.8, font: fontBold, color: corPreto });
    p2.drawText('PAX', { x: M + 244, y: thY, size: 6.8, font: fontBold, color: corPreto });
    p2.drawText('KEY ABILITIES / NOTES', { x: M + 292, y: thY, size: 6.8, font: fontBold, color: corPreto });

    for (let i = 0; i < TOTAL_LINHAS_APTIDOES; i++) {
        const rowH = 35;
        const ry = aptTop - 48 - (i + 1) * (rowH + 3);
        const bg = i % 2 === 0 ? corBranco : corFundoClaro;

        criarTextoCampo(p2, `apt_nome_${i}`, { x: M + 5, y: ry, w: 150, h: rowH, valor: lerCampoTela(`apt_nome_${i}`), multiline: true, fontSize: 7.8, bg });
        criarTextoCampo(p2, `apt_grau_${i}`, { x: M + 158, y: ry, w: 78, h: rowH, valor: lerCampoTela(`apt_grau_${i}`), align: 'center', fontSize: 7.8, bg });
        criarTextoCampo(p2, `apt_pax_${i}`, { x: M + 239, y: ry, w: 46, h: rowH, valor: lerCampoTela(`apt_pax_${i}`), align: 'center', fontSize: 7.8, bg: corDestaqueTotal });
        criarTextoCampo(p2, `apt_notas_${i}`, { x: M + 288, y: ry, w: UW - 293, h: rowH, valor: lerCampoTela(`apt_notas_${i}`), multiline: true, fontSize: 7.6, bg });
    }

    // Weapons & Gear | Background & Contact (y = 188 .. 442)
    const wgTop = 442;
    const wgBot = 188;
    const wgH = wgTop - wgBot; // 254

    desenharBloco(p2, { x: M, y: wgBot, w: halfW, h: wgH, titulo: 'WEAPONS & GEAR' });
    p2.drawText('PLUMBER PROTO-TOOL / PRIMARY WEAPON', { x: M + 6, y: wgTop - 27, size: 6.3, font: fontBold, color: corCinza });
    criarTextoCampo(p2, 'primary_weapon', { x: M + 5, y: wgTop - 88, w: halfW - 10, h: 58, valor: lerCampoTela('primary_weapon'), multiline: true, fontSize: 7.8 });

    p2.drawText('ARMOR / PROTECTIVE SUIT', { x: M + 6, y: wgTop - 101, size: 6.3, font: fontBold, color: corCinza });
    criarTextoCampo(p2, 'armor_suit', { x: M + 5, y: wgTop - 162, w: halfW - 10, h: 58, valor: lerCampoTela('armor_suit'), multiline: true, fontSize: 7.8 });

    p2.drawText('GADGETS & SPECIAL AMMUNITION (Track Charges / Ammo Die)', { x: M + 6, y: wgTop - 175, size: 6.0, font: fontBold, color: corCinza });
    criarTextoCampo(p2, 'gadgets_ammo', { x: M + 5, y: wgBot + 6, w: halfW - 10, h: 66, valor: lerCampoTela('gadgets_ammo'), multiline: true, fontSize: 7.8 });

    desenharBloco(p2, { x: rightColX, y: wgBot, w: halfW, h: wgH, titulo: 'BACKGROUND & CONTACT' });
    p2.drawText('CAMPAIGN FRAMEWORK / ORGANIZATION', { x: rightColX + 6, y: wgTop - 27, size: 6.3, font: fontBold, color: corCinza });
    criarTextoCampo(p2, 'campaign_org', { x: rightColX + 5, y: wgTop - 88, w: halfW - 10, h: 58, valor: lerCampoTela('campaign_org'), multiline: true, fontSize: 7.8 });

    p2.drawText('MOTIVATION (Why are you out here?)', { x: rightColX + 6, y: wgTop - 101, size: 6.3, font: fontBold, color: corCinza });
    criarTextoCampo(p2, 'motivation', { x: rightColX + 5, y: wgTop - 162, w: halfW - 10, h: 58, valor: lerCampoTela('motivation'), multiline: true, fontSize: 7.8 });

    p2.drawText('KEY RELATIONSHIPS (Family, Mentors, Rivals)', { x: rightColX + 6, y: wgTop - 175, size: 6.3, font: fontBold, color: corCinza });
    criarTextoCampo(p2, 'key_relationships', { x: rightColX + 5, y: wgBot + 6, w: halfW - 10, h: 66, valor: lerCampoTela('key_relationships'), multiline: true, fontSize: 7.8 });

    // Tier Progression Reference (GM Tool) (y = 38 .. 180)
    const refTop = 180;
    const refBot = 38;
    desenharBloco(p2, { x: M, y: refBot, w: UW, h: refTop - refBot, titulo: 'TIER PROGRESSION REFERENCE (GM Tool)' });

    const refCols = ['Tier', 'Total PAX', 'Base Energy', 'Base Def', 'Atk Bonus', 'Dmg Die', 'Aptitude Max'];
    const refRows = REFERENCIA_TIERS;
    const colStep = (UW - 10) / refCols.length;

    refCols.forEach((colName, cIdx) => {
        p2.drawText(colName, { x: M + 10 + cIdx * colStep, y: refTop - 30, size: 7.2, font: fontBold, color: corPreto });
    });

    refRows.forEach((rowVals, rIdx) => {
        const ry = refTop - 50 - rIdx * 20;
        p2.drawRectangle({
            x: M + 5,
            y: ry - 4,
            width: UW - 10,
            height: 18,
            color: rIdx % 2 === 0 ? corFundoClaro : corBranco,
            borderWidth: 0.6,
            borderColor: corCinza
        });
        rowVals.forEach((val, cIdx) => {
            p2.drawText(val, { x: M + 10 + cIdx * colStep, y: ry + 2, size: 7.2, font: cIdx === 0 ? fontBold : fontRegular, color: corPreto });
        });
    });

    p2.drawText('BEN 10 BEYOND: THE ROLEPLAYING GAME — HERO RECORD', { x: M, y: 24, size: 7, font: fontBold, color: corCinza });
    p2.drawText('PAGE 02 / 02', { x: W - M - 52, y: 24, size: 7, font: fontBold, color: corCinza });

    form.updateFieldAppearances(fontRegular);

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = (lerCampoTela('hero_name') || nomePadrao).replace(/[^a-zA-Z0-9À-ÿ_-]+/g, '_');
    link.href = url;
    link.download = `Ben10Beyond_HeroRecord_${slug}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
}
