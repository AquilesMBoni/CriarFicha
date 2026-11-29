/* =========================================================
   MENU 3D INTERATIVO DO OMNITRIX (Three.js)
   Estados: REPOUSO → HOVER → ATIVO → FECHANDO
   - Inclina na direção do mouse
   - Clique: sobe o núcleo e abre o holograma com as páginas
   - Roda do mouse / setas: gira só o Rotator (90° por página)
   - Clicar no nome da página: fecha, dispara o flash e navega
========================================================= */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export function iniciarMenuOmnitrix({ container, canvas, holograma, cartao, btnFechar, btnAnterior, btnProximo, urlModelo, paginas, indiceInicial = 0, aoNavegar }) {
    let indiceAtual = indiceInicial;
    let estado = 'REPOUSO';
    let menuOculto = false;
    let vivo = true;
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

    const cena = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, alvoCameraZ);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    cena.add(new THREE.AmbientLight(0xffffff, 1.3));
    const luzPrincipal = new THREE.DirectionalLight(0xffffff, 2.2);
    luzPrincipal.position.set(3, 5, 4);
    cena.add(luzPrincipal);
    const luzVerde = new THREE.PointLight(0xb9ff35, 1.5, 6);
    luzVerde.position.set(0, 0.6, 1.5);
    cena.add(luzVerde);

    const pivo = new THREE.Group();
    pivo.rotation.x = ROT_FRENTE_X;
    cena.add(pivo);

    let objRotator = null;
    const pecasQueSobem = [];
    const materiaisVerdes = [];

    new GLTFLoader().load(urlModelo, gltf => {
        if (!vivo) return;
        const modelo = gltf.scene;
        const caixa = new THREE.Box3().setFromObject(modelo);
        const tamanho = caixa.getSize(new THREE.Vector3());
        const centro = caixa.getCenter(new THREE.Vector3());
        const escala = 2.75 / Math.max(tamanho.x, tamanho.y, tamanho.z);
        modelo.scale.setScalar(escala);
        modelo.position.sub(centro.multiplyScalar(escala));

        let objMostrador = null;
        let objTecnologico = null;
        modelo.traverse(child => {
            const nome = child.name.toLowerCase();
            if (!objMostrador && nome.includes('mostrador')) objMostrador = child;
            else if (!objRotator && nome.includes('rotator')) objRotator = child;
            else if (!objTecnologico && nome.includes('tecnologico')) objTecnologico = child;

            if (child.isMesh && child.material) {
                child.material.emissive = new THREE.Color(0x8eff29);
                child.material.emissiveIntensity = alvoBrilhoVerde;
                materiaisVerdes.push(child.material);
            }
        });

        pivo.add(modelo);
        /* Calcula os eixos com o mostrador apontado para cima */
        pivo.rotation.set(0, 0, 0);
        pivo.updateMatrixWorld(true);

        [objMostrador, objRotator, objTecnologico].forEach(peca => {
            if (!peca) return;
            const posMundo = peca.parent.localToWorld(peca.position.clone());
            const posLocalSubida = peca.parent.worldToLocal(posMundo.add(new THREE.Vector3(0, 0.3, 0)));
            peca.userData.posInicial = peca.position.clone();
            peca.userData.deltaSubida = posLocalSubida.sub(peca.position);
            pecasQueSobem.push(peca);
        });

        if (objRotator) {
            const quatPai = objRotator.parent.getWorldQuaternion(new THREE.Quaternion());
            objRotator.userData.eixoGiro = new THREE.Vector3(0, 1, 0).applyQuaternion(quatPai.invert()).normalize();
            objRotator.userData.quatInicial = objRotator.quaternion.clone();
        }

        pivo.rotation.set(ROT_FRENTE_X, 0, 0);
        pivo.updateMatrixWorld(true);
    });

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
        if (menuOculto || estado === 'ATIVO' || estado === 'FECHANDO') return;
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
    }

    function trocarPagina(direcao) {
        if (estado !== 'ATIVO') return;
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
        else if (estado === 'ATIVO') trocarPagina(1);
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
    /* Acessibilidade: Enter/Espaço no relógio abre o menu */
    const aoTeclaContainer = e => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target === container) {
            e.preventDefault();
            aoClicarCanvas();
        }
    };

    window.addEventListener('pointermove', aoMoverPonteiro, { passive: true });
    canvas.addEventListener('click', aoClicarCanvas);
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

    function animar() {
        rafId = requestAnimationFrame(animar);
        if (menuOculto && estado === 'REPOUSO') return; /* economiza GPU enquanto escondido */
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
            if (!visivel && estado === 'ATIVO') fechar();
            container.classList.toggle('oculto-modulo', !visivel);
        },
        sincronizarPagina(indice) {
            if (indice < 0 || estado === 'ATIVO') return;
            alvoGiroRotator += (indice - indiceAtual) * (Math.PI / 2);
            indiceAtual = indice;
            cartao.textContent = paginas[indiceAtual].titulo;
        },
        destruir() {
            vivo = false;
            cancelAnimationFrame(rafId);
            timers.forEach(clearTimeout);
            observador.disconnect();
            window.removeEventListener('pointermove', aoMoverPonteiro);
            canvas.removeEventListener('click', aoClicarCanvas);
            btnAnterior.removeEventListener('click', aoAnterior);
            btnProximo.removeEventListener('click', aoProximo);
            container.removeEventListener('wheel', aoRoda);
            container.removeEventListener('keydown', aoTeclaContainer);
            cartao.removeEventListener('click', aoClicarCartao);
            btnFechar.removeEventListener('click', aoFechar);
            document.removeEventListener('pointerdown', aoClicarFora);
            document.removeEventListener('keydown', aoTecla);
            cena.traverse(obj => {
                obj.geometry?.dispose?.();
                if (obj.material) [].concat(obj.material).forEach(m => m.dispose?.());
            });
            renderer.dispose();
        }
    };
}
