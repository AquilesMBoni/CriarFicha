/* =========================================================
   MENU 3D INTERATIVO DO OMNITRIX (Three.js)
   Estados: REPOUSO → HOVER → ATIVO → FECHANDO  (+ SEGREDO)
   - Inclina na direção do mouse
   - Clique: sobe o núcleo e abre o holograma com as páginas
   - Roda do mouse / setas: gira só o Rotator (90° por página)
   - Clicar no nome da página: fecha, dispara o flash e navega

   MODO SECRETO (ALBEDO)
   Com o menu aberto, gire: 1× direita, 2× esquerda, 4× direita,
   1× esquerda (8 giros) e clique para ativar/desativar.
   A sequência zera ao mudar de página e a cada 8 giros.
========================================================= */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { CORES_ALBEDO, CORES_NORMAL } from '@/lib/tema';
import { dprEfeitos, modoLeve, observarVisibilidade } from '@/lib/desempenho';

/* +1 = direita (próxima página / ▶), -1 = esquerda (página anterior / ◀) */
export const COMBINACAO_SECRETA = [1, -1, -1, 1, 1, 1, 1, -1];

const CORES_TEMA = {
    normal: { emissivo: CORES_NORMAL.emissivo, luz: CORES_NORMAL.neon },
    albedo: { emissivo: CORES_ALBEDO.neon, luz: CORES_ALBEDO.neon }
};

export function iniciarMenuOmnitrix({
    container,
    palco,
    holograma,
    cartao,
    btnFechar,
    btnAnterior,
    btnProximo,
    urlModelo,
    urlModeloAlbedo,
    temaInicial = 'normal',
    paginas,
    indiceInicial = 0,
    aoNavegar,
    aoSegredo
}) {
    let indiceAtual = indiceInicial;
    let estado = 'REPOUSO';
    let menuOculto = false;
    let vivo = true;
    let temaModelo = temaInicial;
    let sequencia = [];
    const timers = new Set();
    const agendar = (fn, ms) => {
        const t = setTimeout(() => {
            timers.delete(t);
            if (vivo) fn();
        }, ms);
        timers.add(t);
        return t;
    };

    cartao.textContent = paginas[indiceAtual].titulo;

    const ROT_FRENTE_X = Math.PI / 2;
    const alvoRotacaoCorpo = new THREE.Euler(ROT_FRENTE_X, 0, 0);
    const alvoPosicaoCorpo = new THREE.Vector3(0, 0, 0);
    let alvoElevacaoNucleo = 0;
    let alvoGiroRotator = 0;
    let alvoBrilhoVerde = 0.7;
    let alvoCameraZ = 4.5;
    let pulsoBrilho = 0;

    const cena = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, alvoCameraZ);

    /*
     * O motor cria o próprio <canvas> dentro do "palco". Se o navegador derrubar o
     * contexto WebGL (limite de ~16 contextos, reset da GPU etc.) e não devolver,
     * um canvas novo é criado — um canvas que perdeu o contexto não ganha outro.
     */
    let renderer = null;
    let contextoPerdido = false;

    function criarRenderer() {
        const canvas = document.createElement('canvas');
        canvas.addEventListener('webglcontextlost', aoPerderContexto);
        canvas.addEventListener('webglcontextrestored', aoRestaurarContexto);
        palco.replaceChildren(canvas);
        const novo = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !modoLeve() });
        novo.setPixelRatio(dprEfeitos());
        novo.toneMapping = THREE.ACESFilmicToneMapping;
        novo.toneMappingExposure = 1.25;
        if (container.clientWidth && container.clientHeight) novo.setSize(container.clientWidth, container.clientHeight, false);
        return novo;
    }

    function aoPerderContexto(e) {
        e.preventDefault(); /* pede ao navegador para restaurar, se puder */
        contextoPerdido = true;
        agendar(() => contextoPerdido && recriarRenderer(), 700);
    }
    function aoRestaurarContexto() {
        contextoPerdido = false;
    }
    function recriarRenderer() {
        const antigo = renderer;
        antigo.domElement.removeEventListener('webglcontextlost', aoPerderContexto);
        antigo.domElement.removeEventListener('webglcontextrestored', aoRestaurarContexto);
        antigo.dispose();
        /* Geometrias e texturas são reenviadas sozinhas para a GPU pelo renderer novo */
        renderer = criarRenderer();
        contextoPerdido = false;
    }
    const contextoEstaPerdido = () => contextoPerdido || renderer.getContext().isContextLost();

    renderer = criarRenderer();

    cena.add(new THREE.AmbientLight(0xffffff, 1.3));
    const luzPrincipal = new THREE.DirectionalLight(0xffffff, 2.2);
    luzPrincipal.position.set(3, 5, 4);
    cena.add(luzPrincipal);
    const luzVerde = new THREE.PointLight(CORES_TEMA[temaModelo].luz, 1.5, 6);
    luzVerde.position.set(0, 0.6, 1.5);
    cena.add(luzVerde);

    const pivo = new THREE.Group();
    pivo.rotation.x = ROT_FRENTE_X;
    cena.add(pivo);

    /* Peças do modelo em uso (trocadas quando o tema muda) */
    let modeloAtual = null;
    let objRotator = null;
    let pecasQueSobem = [];
    let materiaisVerdes = [];

    /**
     * Prepara um modelo carregado: escala, centraliza e calcula os eixos de subida/giro
     * num grupo neutro (mostrador para cima), sem mexer no pivô que está animando.
     */
    function prepararModelo(gltf, tema) {
        const modelo = gltf.scene;
        const caixa = new THREE.Box3().setFromObject(modelo);
        const tamanho = caixa.getSize(new THREE.Vector3());
        const centro = caixa.getCenter(new THREE.Vector3());
        const escala = 2.75 / Math.max(tamanho.x, tamanho.y, tamanho.z);
        modelo.scale.setScalar(escala);
        modelo.position.sub(centro.multiplyScalar(escala));

        let objMostrador = null;
        let rotator = null;
        let objTecnologico = null;
        const materiais = [];
        modelo.traverse(child => {
            const nome = child.name.toLowerCase();
            if (!objMostrador && nome.includes('mostrador')) objMostrador = child;
            else if (!rotator && nome.includes('rotator')) rotator = child;
            else if (!objTecnologico && nome.includes('tecnologico')) objTecnologico = child;

            if (child.isMesh && child.material) {
                child.material.emissive = new THREE.Color(CORES_TEMA[tema].emissivo);
                child.material.emissiveIntensity = alvoBrilhoVerde;
                materiais.push(child.material);
            }
        });

        const neutro = new THREE.Group();
        neutro.add(modelo);
        neutro.updateMatrixWorld(true);

        const pecas = [];
        [objMostrador, rotator, objTecnologico].forEach(peca => {
            if (!peca) return;
            const posMundo = peca.parent.localToWorld(peca.position.clone());
            const posLocalSubida = peca.parent.worldToLocal(posMundo.add(new THREE.Vector3(0, 0.3, 0)));
            peca.userData.posInicial = peca.position.clone();
            peca.userData.deltaSubida = posLocalSubida.sub(peca.position);
            pecas.push(peca);
        });

        if (rotator) {
            const quatPai = rotator.parent.getWorldQuaternion(new THREE.Quaternion());
            rotator.userData.eixoGiro = new THREE.Vector3(0, 1, 0).applyQuaternion(quatPai.invert()).normalize();
            rotator.userData.quatInicial = rotator.quaternion.clone();
        }
        neutro.remove(modelo);
        return { modelo, rotator, pecas, materiais };
    }

    const urls = { normal: urlModelo, albedo: urlModeloAlbedo || urlModelo };
    const carregados = {};
    function carregarModelo(tema) {
        if (!carregados[tema]) {
            carregados[tema] = new Promise((resolve, reject) => {
                new GLTFLoader().load(urls[tema], gltf => resolve(prepararModelo(gltf, tema)), undefined, reject);
            });
        }
        return carregados[tema];
    }

    function montarModelo(pronto) {
        if (modeloAtual) pivo.remove(modeloAtual);
        modeloAtual = pronto.modelo;
        objRotator = pronto.rotator;
        pecasQueSobem = pronto.pecas;
        materiaisVerdes = pronto.materiais;
        pivo.add(modeloAtual);
    }

    carregarModelo(temaModelo)
        .then(pronto => vivo && montarModelo(pronto))
        .catch(() => {});

    const observador = new ResizeObserver(() => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
    });
    observador.observe(container);

    function aoMoverPonteiro(e) {
        if (menuOculto || estado === 'ATIVO' || estado === 'FECHANDO' || estado === 'SEGREDO') return;
        const rect = container.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / 260;
        const dy = (e.clientY - (rect.top + rect.height / 2)) / 260;
        if (Math.hypot(dx, dy) < 1.35) {
            estado = 'HOVER';
            alvoRotacaoCorpo.y = THREE.MathUtils.clamp(dx, -1, 1) * 0.55;
            alvoRotacaoCorpo.x = ROT_FRENTE_X + THREE.MathUtils.clamp(dy, -1, 1) * 0.45;
        } else if (estado === 'HOVER') {
            estado = 'REPOUSO';
            alvoRotacaoCorpo.set(ROT_FRENTE_X, 0, 0);
        }
    }

    function ativar() {
        estado = 'ATIVO';
        container.classList.add('ativo');
        alvoCameraZ = 7.2;
        alvoRotacaoCorpo.set(0, 0, 0);
        alvoPosicaoCorpo.set(0, -1.2, 0);
        alvoElevacaoNucleo = 0.28;
        alvoBrilhoVerde = 1.4;
        agendar(() => {
            if (estado === 'ATIVO') holograma.classList.add('visivel');
        }, 260);
    }

    function fechar(aoTerminar = null) {
        estado = 'FECHANDO';
        holograma.classList.remove('visivel');
        alvoElevacaoNucleo = 0;
        alvoBrilhoVerde = aoTerminar ? 5.5 : 0.7;

        if (aoTerminar) {
            luzVerde.intensity = 8;
            agendar(aoTerminar, 170);
            return;
        }
        agendar(() => {
            alvoCameraZ = 4.5;
            alvoRotacaoCorpo.set(ROT_FRENTE_X, 0, 0);
            alvoPosicaoCorpo.set(0, 0, 0);
            alvoBrilhoVerde = 0.7;
            container.classList.remove('ativo');
        }, 220);
        agendar(() => {
            estado = 'REPOUSO';
        }, 560);
    }

    /* Depois de navegar, volta o relógio à posição de repouso */
    function resetarAposNavegar() {
        alvoCameraZ = 4.5;
        alvoRotacaoCorpo.set(ROT_FRENTE_X, 0, 0);
        alvoPosicaoCorpo.set(0, 0, 0);
        alvoBrilhoVerde = 0.7;
        container.classList.remove('ativo');
        estado = 'REPOUSO';
        sequencia = [];
    }

    /* ---------- Combinação secreta ---------- */
    function registrarGiro(direcao) {
        /* 8 é o número-chave: depois de 8 giros a sequência recomeça do zero */
        if (sequencia.length >= COMBINACAO_SECRETA.length) sequencia = [];
        sequencia.push(direcao);
    }

    const combinacaoCompleta = () =>
        sequencia.length === COMBINACAO_SECRETA.length && sequencia.every((d, i) => d === COMBINACAO_SECRETA[i]);

    function tentarSegredo() {
        if (!aoSegredo || !combinacaoCompleta()) return false;
        sequencia = [];
        aoSegredo();
        return true;
    }

    function trocarPagina(direcao) {
        if (estado !== 'ATIVO') return;
        registrarGiro(direcao);
        indiceAtual = (indiceAtual + direcao + paginas.length) % paginas.length;
        alvoGiroRotator += direcao * (Math.PI / 2);
        cartao.style.transform = 'scale(0.84)';
        agendar(() => {
            cartao.textContent = paginas[indiceAtual].titulo;
            cartao.style.transform = 'scale(1)';
        }, 100);
    }

    const aoClicarCanvas = () => {
        if (estado === 'REPOUSO' || estado === 'HOVER') ativar();
        else if (estado === 'ATIVO' && !tentarSegredo()) trocarPagina(1);
    };
    const aoAnterior = e => {
        e.stopPropagation();
        trocarPagina(-1);
    };
    const aoProximo = e => {
        e.stopPropagation();
        trocarPagina(1);
    };
    const aoRoda = e => {
        if (estado !== 'ATIVO') return;
        e.preventDefault();
        trocarPagina(e.deltaY > 0 ? 1 : -1);
    };
    const aoClicarCartao = e => {
        e.stopPropagation();
        if (estado !== 'ATIVO') return;
        if (tentarSegredo()) return;
        const destino = paginas[indiceAtual];
        fechar(() => aoNavegar(destino, resetarAposNavegar));
    };
    const aoFechar = e => {
        e.stopPropagation();
        if (estado === 'ATIVO') fechar();
    };
    const aoClicarFora = e => {
        if (estado === 'ATIVO' && !container.contains(e.target)) fechar();
    };
    const aoTecla = e => {
        if (e.key === 'Escape' && estado === 'ATIVO') fechar();
    };
    /* Acessibilidade: Enter/Espaço no relógio abre o menu; setas giram o Rotator */
    const aoTeclaContainer = e => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === container) {
            e.preventDefault();
            aoClicarCanvas();
        } else if (estado === 'ATIVO' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
            e.preventDefault();
            trocarPagina(e.key === 'ArrowRight' ? 1 : -1);
        }
    };

    window.addEventListener('pointermove', aoMoverPonteiro, { passive: true });
    palco.addEventListener('click', aoClicarCanvas);
    btnAnterior.addEventListener('click', aoAnterior);
    btnProximo.addEventListener('click', aoProximo);
    container.addEventListener('wheel', aoRoda, { passive: false });
    container.addEventListener('keydown', aoTeclaContainer);
    cartao.addEventListener('click', aoClicarCartao);
    btnFechar.addEventListener('click', aoFechar);
    document.addEventListener('pointerdown', aoClicarFora);
    document.addEventListener('keydown', aoTecla);

    const inicio = performance.now();
    let fatorElevacao = 0;
    let giroAtual = 0;
    let rafId;
    /* Parado no topo da página: não desenha quando a página rolou e ele saiu da tela,
       e no modo leve (celular) desenha em 30 quadros por segundo */
    const leve = modoLeve();
    let foraDaTela = false;
    let quadro = 0;
    const pararObsTela = observarVisibilidade(container, visivel => (foraDaTela = !visivel));

    function animar() {
        rafId = requestAnimationFrame(animar);
        if ((menuOculto || foraDaTela) && estado === 'REPOUSO') return; /* economiza GPU enquanto escondido */
        if (leve && estado === 'REPOUSO' && quadro++ % 2) return;
        if (contextoPerdido) return; /* aguardando restauração ou canvas novo */
        const t = (performance.now() - inicio) / 1000;
        const lerp = THREE.MathUtils.lerp;

        camera.position.z = lerp(camera.position.z, alvoCameraZ, 0.12);
        pivo.rotation.x = lerp(pivo.rotation.x, alvoRotacaoCorpo.x, 0.12);
        pivo.rotation.y = lerp(pivo.rotation.y, alvoRotacaoCorpo.y, 0.12);
        pivo.rotation.z = lerp(pivo.rotation.z, alvoRotacaoCorpo.z, 0.12);
        pivo.position.lerp(alvoPosicaoCorpo, 0.12);

        fatorElevacao = lerp(fatorElevacao, alvoElevacaoNucleo > 0 ? 1 : 0, 0.14);
        pecasQueSobem.forEach(peca => {
            peca.position.copy(peca.userData.posInicial).addScaledVector(peca.userData.deltaSubida, fatorElevacao);
        });

        if (objRotator?.userData.eixoGiro) {
            giroAtual = lerp(giroAtual, alvoGiroRotator, 0.15);
            const q = new THREE.Quaternion().setFromAxisAngle(objRotator.userData.eixoGiro, giroAtual);
            objRotator.quaternion.copy(objRotator.userData.quatInicial).multiply(q);
        }

        let brilhoAlvo = alvoBrilhoVerde;
        if (estado === 'REPOUSO' || estado === 'HOVER') {
            const respiracao = (Math.sin(t * 2.5) + 1) * 0.5;
            brilhoAlvo = 0.35 + respiracao * 0.85;
            luzVerde.intensity = 0.9 + respiracao * 1.3;
        } else if (estado === 'SEGREDO') {
            /* Leve balanço para exibir o relógio + picos de brilho a cada pulso */
            alvoRotacaoCorpo.y = Math.sin(t * 1.4) * 0.22;
            pulsoBrilho *= 0.93;
            brilhoAlvo = alvoBrilhoVerde + pulsoBrilho;
            luzVerde.intensity = 1.6 + pulsoBrilho * 1.6;
        }
        materiaisVerdes.forEach(mat => {
            mat.emissiveIntensity = lerp(mat.emissiveIntensity, brilhoAlvo, 0.12);
        });

        renderer.render(cena, camera);
    }
    animar();

    return {
        definirVisivel(visivel) {
            menuOculto = !visivel;
            /* Voltando de um módulo: se o contexto caiu enquanto estava escondido, refaz o canvas */
            if (visivel && contextoEstaPerdido()) recriarRenderer();
            if (!visivel && estado === 'ATIVO') fechar();
            container.classList.toggle('oculto-modulo', !visivel);
        },
        sincronizarPagina(indice) {
            /* Mudou de página: a combinação secreta recomeça */
            sequencia = [];
            if (indice < 0 || estado === 'ATIVO' || estado === 'SEGREDO') return;
            alvoGiroRotator += (indice - indiceAtual) * (Math.PI / 2);
            indiceAtual = indice;
            cartao.textContent = paginas[indiceAtual].titulo;
        },

        /* ---------- Sequência do modo secreto (orquestrada pelo React) ---------- */
        /** Leva o relógio para o centro da tela, de frente, e pré-carrega o modelo do tema novo. */
        iniciarSegredo(temaNovo) {
            estado = 'SEGREDO';
            sequencia = [];
            holograma.classList.remove('visivel');
            container.classList.add('ativo', 'centro');
            container.classList.remove('retornando');
            alvoCameraZ = 4.4;
            alvoRotacaoCorpo.set(ROT_FRENTE_X, 0, 0);
            alvoPosicaoCorpo.set(0, 0, 0);
            alvoElevacaoNucleo = 0.28;
            alvoBrilhoVerde = 1.2;
            carregarModelo(temaNovo).catch(() => {});
        },
        /** Pico de brilho sincronizado com cada flash da tela. */
        pulsar(forca = 3) {
            pulsoBrilho = Math.max(pulsoBrilho, forca);
        },
        /** Troca o modelo e as cores do relógio (normal ↔ Albedo). */
        async trocarTema(tema) {
            if (tema === temaModelo) return;
            temaModelo = tema;
            luzVerde.color.set(CORES_TEMA[tema].luz);
            pulsoBrilho = 6;
            try {
                const pronto = await carregarModelo(tema);
                if (!vivo || temaModelo !== tema) return;
                pronto.materiais.forEach(m => (m.emissiveIntensity = alvoBrilhoVerde + pulsoBrilho));
                montarModelo(pronto);
            } catch {
                /* Sem o modelo do Albedo: mantém o atual, só com as cores novas */
                materiaisVerdes.forEach(m => m.emissive.set(CORES_TEMA[tema].emissivo));
            }
        },
        /** Devolve o relógio ao topo e ao repouso. */
        finalizarSegredo(aoTerminar) {
            alvoElevacaoNucleo = 0;
            alvoBrilhoVerde = 0.7;
            alvoRotacaoCorpo.set(ROT_FRENTE_X, 0, 0);
            container.classList.add('retornando');
            container.classList.remove('centro');
            agendar(() => {
                container.classList.remove('retornando');
                resetarAposNavegar();
                aoTerminar?.();
            }, 620);
        },

        destruir() {
            vivo = false;
            cancelAnimationFrame(rafId);
            pararObsTela();
            timers.forEach(clearTimeout);
            observador.disconnect();
            window.removeEventListener('pointermove', aoMoverPonteiro);
            palco.removeEventListener('click', aoClicarCanvas);
            btnAnterior.removeEventListener('click', aoAnterior);
            btnProximo.removeEventListener('click', aoProximo);
            container.removeEventListener('wheel', aoRoda);
            container.removeEventListener('keydown', aoTeclaContainer);
            cartao.removeEventListener('click', aoClicarCartao);
            btnFechar.removeEventListener('click', aoFechar);
            document.removeEventListener('pointerdown', aoClicarFora);
            document.removeEventListener('keydown', aoTecla);
            Object.values(carregados).forEach(p =>
                p
                    .then(({ modelo }) =>
                        modelo.traverse(obj => {
                            obj.geometry?.dispose?.();
                            if (obj.material) [].concat(obj.material).forEach(m => m.dispose?.());
                        })
                    )
                    .catch(() => {})
            );
            renderer.dispose();
            renderer.forceContextLoss();
            palco.replaceChildren();
        }
    };
}
