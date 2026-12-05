/* =========================================================
   EFEITOS DE BOLHAS (Omnitrix)
   - Materialização dos títulos letra por letra
   - Rastro de bolhas do mouse
   - Bolhas pretas do fundo do "Man of Action"
   - Dissolução de um texto em fumaça de bolhas (tela de carregamento)
   Cada função devolve um "destruir()" para o cleanup do React.
========================================================= */
import { prefereMenosMovimento } from '@/lib/movimento';
import { corTema, corTemaHex } from '@/lib/tema';
import { CONSULTA_CELULAR, dprEfeitos, modoLeve, observarVisibilidade } from '@/lib/desempenho';

const dprLimitado = dprEfeitos;

/* Brilho (shadowBlur) é o que mais pesa no canvas: no celular as bolhas vão sem ele */
let comBrilho = null;
const bolhasComBrilho = () => (comBrilho ??= !modoLeve());

export class BolhaMaterializacao {
    constructor(x, y, escala = 1, opcoes = {}) {
        const angulo = Math.random() * Math.PI * 2;
        const impulso = (Math.random() * 2.4 + 0.6) * escala * (opcoes.impulso ?? 1);
        const espalhar = opcoes.espalhar ?? 24;

        this.x = x + (Math.random() - 0.5) * espalhar;
        this.y = y + (Math.random() - 0.5) * espalhar;
        this.vx = Math.cos(angulo) * impulso;
        this.vy = Math.sin(angulo) * impulso - (opcoes.subida ?? 0.85);
        this.raio = (Math.random() * 8.5 + 3.8) * escala;
        this.crescimento = (Math.random() * 0.22 + 0.08) * escala;
        this.opacidade = opcoes.opacidade ?? 0.95;
        this.decai = (Math.random() * 0.02 + 0.017) * (opcoes.decaimento ?? 1);
        this.atraso = opcoes.atraso ?? 0;

        const sorteio = Math.random();
        this.estilo = sorteio < 0.55 ? 'neon' : sorteio < 0.85 ? 'escura' : 'clara';
    }

    atualizar() {
        if (this.atraso > 0) {
            this.atraso--;
            return;
        }
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.96;
        this.vy -= 0.03;
        this.raio += this.crescimento;
        this.opacidade -= this.decai;
    }

    desenhar(ctx) {
        if (this.opacidade <= 0 || this.atraso > 0) return;
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.raio, 0, Math.PI * 2);

        if (this.estilo === 'neon') {
            ctx.fillStyle = corTema(185, 255, 53, this.opacidade * 0.85);
            ctx.strokeStyle = corTema(235, 255, 190, this.opacidade);
        } else if (this.estilo === 'escura') {
            ctx.fillStyle = corTema(7, 18, 5, this.opacidade * 0.9);
            ctx.strokeStyle = corTema(138, 203, 56, this.opacidade);
        } else {
            ctx.fillStyle = corTema(57, 255, 20, this.opacidade * 0.5);
            ctx.strokeStyle = corTema(185, 255, 53, this.opacidade);
        }

        if (bolhasComBrilho()) {
            ctx.shadowColor = corTemaHex('#b9ff35');
            ctx.shadowBlur = 12;
        }
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
    }
}

/** Canvas que cobre uma seção e solta bolhas sobre elementos (letras). */
export function criarControladorCanvas(secao, canvas) {
    const ctx = canvas.getContext('2d');
    const bolhas = [];
    let animando = false;
    let rafId = null;
    let vivo = true;

    function redimensionar() {
        const dpr = dprLimitado();
        const rect = secao.getBoundingClientRect();
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function loop() {
        if (!vivo) return;
        const rect = secao.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);

        for (let i = bolhas.length - 1; i >= 0; i--) {
            bolhas[i].atualizar();
            bolhas[i].desenhar(ctx);
            if (bolhas[i].opacidade <= 0) bolhas.splice(i, 1);
        }

        if (bolhas.length > 0) {
            rafId = requestAnimationFrame(loop);
        } else {
            animando = false;
        }
    }

    function emitirNoElemento(elemento, quantidade = 14, escala = 1) {
        const secaoRect = secao.getBoundingClientRect();
        const r = elemento.getBoundingClientRect();
        const cx = r.left - secaoRect.left + r.width / 2;
        const cy = r.top - secaoRect.top + r.height / 2;

        for (let i = 0; i < quantidade; i++) bolhas.push(new BolhaMaterializacao(cx, cy, escala));

        if (!animando) {
            animando = true;
            rafId = requestAnimationFrame(loop);
        }
    }

    redimensionar();
    window.addEventListener('resize', redimensionar);

    return {
        emitirNoElemento,
        destruir() {
            vivo = false;
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', redimensionar);
        }
    };
}

/**
 * Revela as letras (spans .titulo-letra) uma a uma com bolhas.
 * Devolve { duracao, cancelar }.
 */
export function animarSequencia(controlador, letras, opcoes = {}) {
    const { atrasoInicial = 120, intervalo = 75, escalaBolha = 1 } = opcoes;
    let { bolhasPorLetra = 14, passoBolha = 1 } = opcoes;
    if (!bolhasComBrilho()) {
        /* Modo leve: metade das bolhas */
        bolhasPorLetra = Math.max(3, Math.round(bolhasPorLetra * 0.6));
        passoBolha = Math.max(passoBolha, 2);
    }

    if (prefereMenosMovimento()) {
        letras.forEach(span => span.classList.add('visivel'));
        return { duracao: 0, cancelar() {} };
    }

    const timers = letras.map((span, indice) =>
        setTimeout(() => {
            if (indice % passoBolha === 0) controlador.emitirNoElemento(span, bolhasPorLetra, escalaBolha);
            span.classList.add('visivel');
        }, atrasoInicial + indice * intervalo)
    );

    return {
        duracao: atrasoInicial + letras.length * intervalo,
        cancelar: () => timers.forEach(clearTimeout)
    };
}

/* ---------------------------------------------------------
   RASTRO DE BOLHAS DO MOUSE (canvas fixo na tela toda)
--------------------------------------------------------- */
export function iniciarRastroMouse(canvas) {
    /* Só com mouse: no toque o rastro atrapalha a rolagem e gasta bateria */
    if (prefereMenosMovimento() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
    const ctx = canvas.getContext('2d');
    const particulas = [];
    let rafId = null;

    function ajustar() {
        const escala = dprLimitado();
        canvas.width = Math.floor(window.innerWidth * escala);
        canvas.height = Math.floor(window.innerHeight * escala);
        canvas.style.width = `${window.innerWidth}px`;
        canvas.style.height = `${window.innerHeight}px`;
        ctx.setTransform(escala, 0, 0, escala, 0, 0);
    }

    function aoMover(evento) {
        const quantidade = evento.pointerType === 'mouse' ? 2 : 1;
        for (let i = 0; i < quantidade; i++) {
            particulas.push({
                x: evento.clientX,
                y: evento.clientY,
                tamanho: Math.random() * 7 + 4,
                vx: Math.random() * 2 - 1,
                vy: Math.random() * -1.5 - 0.5,
                opacidade: 0.8,
                verde: Math.random() > 0.5
            });
        }
        /* O loop só roda enquanto há bolhas (antes limpava a tela inteira a cada quadro, mesmo parado) */
        if (rafId === null) rafId = requestAnimationFrame(animar);
    }

    function animar() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (let i = particulas.length - 1; i >= 0; i--) {
            const b = particulas[i];
            b.x += b.vx;
            b.y += b.vy;
            b.tamanho += 0.18;
            b.opacidade -= 0.018;
            if (b.opacidade <= 0) {
                particulas.splice(i, 1);
                continue;
            }
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.tamanho, 0, Math.PI * 2);
            ctx.fillStyle = b.verde ? corTema(57, 255, 20, b.opacidade) : `rgba(30, 30, 30, ${b.opacidade})`;
            ctx.strokeStyle = b.verde ? `rgba(255, 255, 255, ${b.opacidade * 0.5})` : corTema(57, 255, 20, b.opacidade);
            ctx.fill();
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
        rafId = particulas.length > 0 ? requestAnimationFrame(animar) : null;
    }

    ajustar();
    window.addEventListener('resize', ajustar);
    window.addEventListener('pointermove', aoMover, { passive: true });

    return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', ajustar);
        window.removeEventListener('pointermove', aoMover);
    };
}

/* ---------------------------------------------------------
   BOLHAS PRETAS DO FUNDO — SEÇÃO MAN OF ACTION
--------------------------------------------------------- */
export function iniciarBolhasFundo(canvas) {
    /* No celular o fundo vira bolhas em CSS (ver 55-celular.css) */
    if (window.matchMedia(CONSULTA_CELULAR).matches) return () => {};
    const ctx = canvas.getContext('2d');
    const reduzido = prefereMenosMovimento();
    let visivel = true;
    const aleatorio = (min, max) => Math.random() * (max - min) + min;
    let bolhas = [];
    let largura = 0;
    let altura = 0;
    let rafId;

    const bordas = y => {
        const t = y / altura;
        return {
            esquerda: t <= 0.54 ? largura * (0.34 * (1 - t / 0.54)) : 0,
            direita: largura * (0.92 - 0.49 * t)
        };
    };

    const criar = (x, y, raio) => ({
        xBase: x, yBase: y, x, y,
        raio: raio * 1.95,
        vx: aleatorio(-0.14, 0.14),
        vy: aleatorio(-0.14, 0.14),
        limite: aleatorio(14, 28)
    });

    function gerar() {
        bolhas = [];
        for (let i = 0; i < 38; i++) {
            const y = aleatorio(0, altura);
            const { esquerda, direita } = bordas(y);
            const s = Math.random();
            const raio = s < 0.3 ? aleatorio(12, 19) : s < 0.75 ? aleatorio(20, 31) : aleatorio(32, 44);
            const x = i % 2 === 0 ? esquerda + aleatorio(-raio * 0.4, raio * 1.6) : direita - aleatorio(-raio * 0.4, raio * 1.6);
            bolhas.push(criar(x, y, raio));
        }
        for (let i = 0; i < 19; i++) {
            const y = aleatorio((i / 19) * altura + 15, ((i + 1) / 19) * altura - 15);
            const { esquerda, direita } = bordas(y);
            bolhas.push(criar(esquerda + (direita - esquerda) * aleatorio(0.22, 0.78), y, aleatorio(23, 35)));
        }
    }

    function desenhar() {
        ctx.clearRect(0, 0, largura, altura);
        ctx.fillStyle = '#000000';
        bolhas.forEach(b => {
            if (!reduzido) {
                b.x += b.vx;
                b.y += b.vy;
                if (Math.abs(b.x - b.xBase) > b.limite) b.vx *= -1;
                if (Math.abs(b.y - b.yBase) > b.limite) b.vy *= -1;
            }
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.raio, 0, Math.PI * 2);
            ctx.fill();
        });
        if (!reduzido && visivel) rafId = requestAnimationFrame(desenhar);
    }

    function ajustar() {
        const dpr = dprLimitado();
        const r = canvas.getBoundingClientRect();
        largura = r.width;
        altura = r.height;
        canvas.width = Math.floor(largura * dpr);
        canvas.height = Math.floor(altura * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        gerar();
        cancelAnimationFrame(rafId);
        desenhar();
    }

    ajustar();
    window.addEventListener('resize', ajustar);
    /* Pausa quando a seção sai da tela */
    const pararObs = observarVisibilidade(canvas, v => {
        if (v === visivel) return;
        visivel = v;
        cancelAnimationFrame(rafId);
        if (v) desenhar();
    });
    return () => {
        cancelAnimationFrame(rafId);
        pararObs();
        window.removeEventListener('resize', ajustar);
    };
}

/* ---------------------------------------------------------
   DISSOLVER UM TEXTO EM FUMAÇA DE BOLHAS
   Amostra os pixels do texto e solta uma bolha em cada ponto,
   subindo como fumaça. Resolve a Promise quando termina.
--------------------------------------------------------- */
export function dissolverEmBolhas(canvas, elementoTexto, { duracaoMax = 1800 } = {}) {
    return new Promise(resolve => {
        if (!canvas || !elementoTexto) return resolve();

        const ctx = canvas.getContext('2d');
        const dpr = dprLimitado();
        const largura = window.innerWidth;
        const altura = window.innerHeight;
        canvas.width = Math.floor(largura * dpr);
        canvas.height = Math.floor(altura * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        /* Desenha o texto num canvas auxiliar na mesma posição para amostrar */
        const r = elementoTexto.getBoundingClientRect();
        const estilo = getComputedStyle(elementoTexto);
        const aux = document.createElement('canvas');
        aux.width = Math.ceil(r.width);
        aux.height = Math.ceil(r.height);
        const actx = aux.getContext('2d', { willReadFrequently: true });
        actx.font = `${estilo.fontWeight} ${estilo.fontSize} ${estilo.fontFamily}`;
        actx.textAlign = 'center';
        actx.textBaseline = 'middle';
        actx.fillStyle = '#fff';
        actx.fillText(elementoTexto.textContent.trim(), aux.width / 2, aux.height / 2 + 2);

        const dados = actx.getImageData(0, 0, aux.width, aux.height).data;
        const passo = Math.max(6, Math.round(Math.min(r.width, 1400) / 120));
        const bolhas = [];
        for (let y = 0; y < aux.height; y += passo) {
            for (let x = 0; x < aux.width; x += passo) {
                if (dados[(y * aux.width + x) * 4 + 3] > 120) {
                    /* Atraso da esquerda para a direita: o título se desfaz como uma onda */
                    const atraso = Math.round((x / aux.width) * 22 + Math.random() * 8);
                    bolhas.push(
                        new BolhaMaterializacao(r.left + x, r.top + y, 0.62 + Math.random() * 0.4, {
                            espalhar: passo,
                            subida: 1.6,
                            impulso: 0.7,
                            decaimento: 0.75,
                            atraso
                        })
                    );
                }
            }
        }

        /* Limita a quantidade para manter 60 fps mesmo em telas grandes */
        const LIMITE = 620;
        while (bolhas.length > LIMITE) bolhas.splice(Math.floor(Math.random() * bolhas.length), 1);

        const inicio = performance.now();
        function loop(agora) {
            ctx.clearRect(0, 0, largura, altura);
            let vivas = 0;
            for (const b of bolhas) {
                b.atualizar();
                b.desenhar(ctx);
                if (b.opacidade > 0) vivas++;
            }
            if (vivas > 0 && agora - inicio < duracaoMax) {
                requestAnimationFrame(loop);
            } else {
                ctx.clearRect(0, 0, largura, altura);
                resolve();
            }
        }
        requestAnimationFrame(loop);
    });
}
