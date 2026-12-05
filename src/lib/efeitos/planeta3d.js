/* =========================================================
   PLANETA 3D COM EFEITOS (Three.js)
   Um único motor para todos os mundos do dossiê:
   - superfície: modelo .glb (glb) OU textura procedural (textura)
   - camadas opcionais: nuvens, atmosfera, sóis, neve,
     fogo/lava e tempestade com relâmpagos
   Arraste para girar; o planeta também gira sozinho.
========================================================= */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { prefereMenosMovimento } from '@/lib/movimento';
import { dprEfeitos, modoLeve, observarVisibilidade } from '@/lib/desempenho';

/* Sprite circular suave para partículas e brilhos */
function texturaBrilho(corCentro = '#ffffff', corMeio = 'rgba(255,255,255,0.6)') {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, corCentro);
    grad.addColorStop(0.35, corMeio);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
}

function pontoAleatorioNaEsfera(raio = 1) {
    const u = Math.random() * 2 - 1;
    const t = Math.random() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    return new THREE.Vector3(s * Math.cos(t) * raio, u * raio, s * Math.sin(t) * raio);
}

/* ---------- Atmosfera (brilho de borda / fresnel) ---------- */
function criarAtmosfera(cor, { raio = 1.22, forca = 0.85, potencia = 1.6 } = {}) {
    const uniforms = { cor: { value: new THREE.Color(cor) }, forca: { value: forca } };
    const malha = new THREE.Mesh(
        new THREE.SphereGeometry(raio, 64, 48),
        new THREE.ShaderMaterial({
            uniforms,
            vertexShader: `
                varying vec3 vNormal; varying vec3 vVista;
                void main() {
                    vNormal = normalize(normalMatrix * normal);
                    vec4 mv = modelViewMatrix * vec4(position, 1.0);
                    vVista = normalize(-mv.xyz);
                    gl_Position = projectionMatrix * mv;
                }`,
            fragmentShader: `
                uniform vec3 cor; uniform float forca;
                varying vec3 vNormal; varying vec3 vVista;
                void main() {
                    /* mais forte junto ao planeta, sumindo suavemente para fora */
                    float f = pow(clamp(-dot(vNormal, vVista), 0.0, 1.0), ${potencia.toFixed(1)});
                    gl_FragColor = vec4(cor, f * forca * 1.6);
                }`,
            transparent: true,
            side: THREE.BackSide,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );
    return { malha, uniforms };
}

/* ---------- Neve: flocos orbitando e caindo sobre o planeta ---------- */
function criarNeve(qtd = 900) {
    const pos = new Float32Array(qtd * 3);
    const dados = [];
    for (let i = 0; i < qtd; i++) {
        const r = 1.05 + Math.random() * 0.75;
        const p = pontoAleatorioNaEsfera(r);
        pos.set([p.x, p.y, p.z], i * 3);
        dados.push({ queda: 0.0008 + Math.random() * 0.0022, giro: 0.002 + Math.random() * 0.006 });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pontos = new THREE.Points(
        geo,
        new THREE.PointsMaterial({
            size: 0.065,
            map: texturaBrilho('#ffffff', 'rgba(220,245,255,0.75)'),
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            color: 0xeaf8ff
        })
    );
    const v = new THREE.Vector3();
    function atualizar() {
        const a = geo.attributes.position.array;
        for (let i = 0; i < qtd; i++) {
            v.fromArray(a, i * 3);
            const d = dados[i];
            /* gira em torno do eixo Y (como uma nevasca circulando) */
            const c = Math.cos(d.giro);
            const s = Math.sin(d.giro);
            const x = v.x * c - v.z * s;
            v.z = v.x * s + v.z * c;
            v.x = x;
            const r = v.length() - d.queda;
            if (r < 1.02) v.copy(pontoAleatorioNaEsfera(1.65 + Math.random() * 0.15));
            else v.setLength(r);
            v.toArray(a, i * 3);
        }
        geo.attributes.position.needsUpdate = true;
    }
    return { objeto: pontos, atualizar };
}

/* ---------- Fogo: labaredas subindo da superfície (Pyros) ---------- */
function criarFogo(qtd = 650) {
    const pos = new Float32Array(qtd * 3);
    const vida = new Float32Array(qtd);
    const tamanho = new Float32Array(qtd);
    const dados = [];
    const nascer = i => {
        const p = pontoAleatorioNaEsfera(1.0);
        pos.set([p.x, p.y, p.z], i * 3);
        vida[i] = 0;
        tamanho[i] = 10 + Math.random() * 26;
        dados[i] = { normal: p.clone().normalize(), vel: 0.003 + Math.random() * 0.007, dec: 0.008 + Math.random() * 0.016 };
    };
    for (let i = 0; i < qtd; i++) {
        nascer(i);
        vida[i] = Math.random();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aVida', new THREE.BufferAttribute(vida, 1));
    geo.setAttribute('aTamanho', new THREE.BufferAttribute(tamanho, 1));

    const material = new THREE.ShaderMaterial({
        uniforms: { mapa: { value: texturaBrilho() }, uEscala: { value: 1 } },
        vertexShader: `
            attribute float aVida; attribute float aTamanho; varying float vVida; uniform float uEscala;
            void main() {
                vVida = aVida;
                vec4 mv = modelViewMatrix * vec4(position, 1.0);
                gl_PointSize = aTamanho * (1.0 - aVida * 0.55) * uEscala / -mv.z;
                gl_Position = projectionMatrix * mv;
            }`,
        fragmentShader: `
            uniform sampler2D mapa; varying float vVida;
            void main() {
                vec4 t = texture2D(mapa, gl_PointCoord);
                vec3 quente = vec3(1.0, 0.92, 0.45);
                vec3 meio = vec3(1.0, 0.45, 0.08);
                vec3 frio = vec3(0.55, 0.06, 0.02);
                vec3 cor = vVida < 0.4 ? mix(quente, meio, vVida / 0.4) : mix(meio, frio, (vVida - 0.4) / 0.6);
                gl_FragColor = vec4(cor, t.a * (1.0 - vVida) * 0.9);
            }`,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });
    const pontos = new THREE.Points(geo, material);

    function atualizar() {
        for (let i = 0; i < qtd; i++) {
            const d = dados[i];
            vida[i] += d.dec;
            if (vida[i] >= 1) {
                nascer(i);
                continue;
            }
            /* sobe pela normal e "ondula" como chama */
            pos[i * 3] += d.normal.x * d.vel + (Math.random() - 0.5) * 0.002;
            pos[i * 3 + 1] += d.normal.y * d.vel + 0.0012;
            pos[i * 3 + 2] += d.normal.z * d.vel + (Math.random() - 0.5) * 0.002;
        }
        geo.attributes.position.needsUpdate = true;
        geo.attributes.aVida.needsUpdate = true;
    }
    return { objeto: pontos, atualizar, material };
}

/* ---------- Relâmpagos na tempestade (Kinet) ---------- */
function criarRelampagos(grupo, cena, materialNuvens) {
    const luz = new THREE.PointLight(0xbff6ff, 0, 2.2);
    cena.add(luz);
    const brilho = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: texturaBrilho('#ffffff', 'rgba(150,230,255,0.7)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 })
    );
    brilho.scale.setScalar(0.8);
    grupo.add(brilho);
    const materialRaio = new THREE.MeshBasicMaterial({ color: 0xe8fbff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    let raio = null;
    let proximo = 0.6;
    let intensidade = 0;

    function novoRaio() {
        if (raio) {
            grupo.remove(raio);
            raio.geometry.dispose();
        }
        /* zigue-zague sobre a camada de nuvens */
        const origem = pontoAleatorioNaEsfera(1.045);
        const tangente = new THREE.Vector3().crossVectors(origem, new THREE.Vector3(Math.random(), Math.random(), Math.random())).normalize();
        const pts = [];
        let atual = origem.clone();
        for (let i = 0; i < 9; i++) {
            pts.push(atual.clone());
            atual = atual
                .add(tangente.clone().multiplyScalar(0.035))
                .add(pontoAleatorioNaEsfera(0.028))
                .setLength(1.04 + Math.random() * 0.012);
        }
        const curva = new THREE.CatmullRomCurve3(pts, false, 'chordal', 0.1);
        raio = new THREE.Mesh(new THREE.TubeGeometry(curva, 32, 0.0075, 6, false), materialRaio);
        grupo.add(raio);
        brilho.position.copy(origem.clone().setLength(1.06));
        const mundo = brilho.getWorldPosition(new THREE.Vector3());
        luz.position.copy(mundo.setLength(1.35));
        intensidade = 1;
    }

    function atualizar(dt) {
        proximo -= dt;
        if (proximo <= 0) {
            novoRaio();
            /* às vezes um segundo clarão logo em seguida */
            proximo = Math.random() < 0.35 ? 0.12 : 0.35 + Math.random() * 1.2;
        }
        intensidade = Math.max(0, intensidade - dt * 5.5);
        const piscar = intensidade * (0.65 + Math.random() * 0.35);
        materialRaio.opacity = piscar;
        brilho.material.opacity = piscar * 0.9;
        luz.intensity = piscar * 8;
        if (materialNuvens) {
            materialNuvens.emissive.set('#9fe8ff');
            materialNuvens.emissiveIntensity = piscar * 0.7;
        }
    }
    return { atualizar, luz };
}

/* ---------- Sóis ao fundo ---------- */
function criarSol(cena, cor, tamanho, x, y) {
    const c = new THREE.Color(cor);
    const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: texturaBrilho('#ffffff', `#${c.getHexString()}`), blending: THREE.AdditiveBlending, depthWrite: false })
    );
    sprite.scale.setScalar(tamanho);
    sprite.position.set(x, y, -6);
    cena.add(sprite);
}

/* ---------- Normaliza o .glb: centro na origem e raio 1 ---------- */
function normalizarModelo(modelo) {
    const caixa = new THREE.Box3().setFromObject(modelo);
    const tamanho = caixa.getSize(new THREE.Vector3());
    const centro = caixa.getCenter(new THREE.Vector3());
    const escala = 2 / Math.max(tamanho.x, tamanho.y, tamanho.z);
    modelo.scale.setScalar(escala);
    modelo.position.copy(centro.multiplyScalar(-escala));
    const pivo = new THREE.Group();
    pivo.add(modelo);
    return pivo;
}

/**
 * @param container elemento que recebe o canvas
 * @param cfg { glb?, textura?, nuvens?, atmosfera?, sois?, neve?, fogo?, lava?, tempestade?, luz? }
 * @param aoCarregar chamado quando a superfície (e nuvens) terminarem de carregar
 */
export function iniciarPlaneta3d(container, cfg, aoCarregar) {
    const reduzido = prefereMenosMovimento();
    const cena = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 4.7);

    const renderer = new THREE.WebGLRenderer({ antialias: !modoLeve(), alpha: true });
    renderer.setPixelRatio(dprEfeitos());
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = cfg.exposicao ?? 1.1;
    renderer.domElement.className = 'planeta-procedural__canvas';
    container.appendChild(renderer.domElement);

    /* Iluminação: ambiente neutro (como o model-viewer) + sol principal */
    const pmrem = new THREE.PMREMGenerator(renderer);
    const ambiente = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    cena.environment = ambiente;
    cena.add(new THREE.AmbientLight(0xffffff, cfg.luz?.ambiente ?? 0.35));
    const sol = new THREE.DirectionalLight(cfg.luz?.cor || '#ffffff', cfg.luz?.intensidade ?? 1.6);
    sol.position.set(-3.5, 2.2, 3.2);
    cena.add(sol);
    if (cfg.luz?.secundaria) {
        const luz2 = new THREE.DirectionalLight(cfg.luz.secundaria, cfg.luz.intensidadeSecundaria ?? 1);
        luz2.position.set(3.8, -1.6, 1.4);
        cena.add(luz2);
    }

    const grupo = new THREE.Group();
    grupo.rotation.z = THREE.MathUtils.degToRad(cfg.inclinacao ?? -18);
    cena.add(grupo);
    const superficie = new THREE.Group();
    grupo.add(superficie);

    const carregador = new THREE.TextureLoader();
    let pendentes = 1 + (cfg.nuvens ? 1 : 0);
    let avisou = false;
    const concluir = () => {
        pendentes--;
        if (pendentes <= 0 && !avisou) {
            avisou = true;
            aoCarregar?.();
        }
    };
    const materiaisSuperficie = [];

    /* ---------- Superfície ---------- */
    if (cfg.glb) {
        new GLTFLoader().load(
            cfg.glb,
            gltf => {
                const pivo = normalizarModelo(gltf.scene);
                pivo.traverse(o => {
                    if (o.isMesh) {
                        o.material.envMapIntensity = cfg.brilhoAmbiente ?? 0.8;
                        materiaisSuperficie.push(o.material);
                    }
                });
                superficie.add(pivo);
                concluir();
            },
            undefined,
            () => concluir()
        );
    } else if (cfg.textura) {
        const mapa = carregador.load(cfg.textura, concluir, undefined, concluir);
        mapa.colorSpace = THREE.SRGBColorSpace;
        mapa.anisotropy = 8;
        const mat = new THREE.MeshStandardMaterial({ map: mapa, roughness: 0.88, metalness: 0.02, envMapIntensity: 0.25 });
        materiaisSuperficie.push(mat);
        superficie.add(new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), mat));
    } else {
        concluir();
    }

    /* ---------- Nuvens ---------- */
    let nuvens = null;
    if (cfg.nuvens) {
        const tex = carregador.load(cfg.nuvens.textura, concluir, undefined, concluir);
        tex.colorSpace = THREE.SRGBColorSpace;
        nuvens = new THREE.Mesh(
            new THREE.SphereGeometry(cfg.nuvens.raio ?? 1.022, 96, 64),
            new THREE.MeshStandardMaterial({
                map: tex,
                transparent: true,
                opacity: cfg.nuvens.opacidade ?? 1,
                depthWrite: false,
                roughness: 1,
                envMapIntensity: cfg.nuvens.reflexo ?? 0.15,
                color: cfg.nuvens.cor || '#ffffff'
            })
        );
        nuvens.userData.velocidade = cfg.nuvens.velocidade ?? 0.0012;
        grupo.add(nuvens);
        /* segunda camada um pouco acima, girando ao contrário (sensação de volume) */
        if (cfg.nuvens.duplas) {
            const segunda = nuvens.clone();
            segunda.material = nuvens.material.clone();
            segunda.material.opacity = (cfg.nuvens.opacidade ?? 1) * 0.55;
            segunda.scale.setScalar(1.018);
            segunda.rotation.y = 2.1;
            segunda.userData.velocidade = -(cfg.nuvens.velocidade ?? 0.0012) * 0.6;
            grupo.add(segunda);
            nuvens.userData.segunda = segunda;
        }
    }

    /* ---------- Atmosfera ---------- */
    let atmosfera = null;
    if (cfg.atmosfera) {
        atmosfera = criarAtmosfera(cfg.atmosfera.cor, cfg.atmosfera);
        cena.add(atmosfera.malha);
    }

    /* ---------- Sóis ---------- */
    (cfg.sois || []).forEach(s => criarSol(cena, s.cor, s.tamanho, s.x, s.y));

    /* ---------- Efeitos animados ---------- */
    const efeitos = [];
    if (cfg.neve) {
        const neve = criarNeve(cfg.neve.quantidade);
        grupo.add(neve.objeto);
        efeitos.push(neve.atualizar);
    }
    let fogo = null;
    if (cfg.fogo) {
        fogo = criarFogo(cfg.fogo.quantidade);
        grupo.add(fogo.objeto);
        efeitos.push(fogo.atualizar);
    }
    let relampagos = null;
    if (cfg.tempestade) relampagos = criarRelampagos(grupo, cena, nuvens?.material);

    /* ---------- Controles: arrastar para girar ---------- */
    const controles = new OrbitControls(camera, renderer.domElement);
    controles.enableZoom = false;
    controles.enablePan = false;
    controles.enableDamping = true;
    controles.rotateSpeed = 0.6;

    const obs = new ResizeObserver(() => {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (!w || !h) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
        /* tamanho das chamas acompanha a altura do palco */
        if (fogo) fogo.material.uniforms.uEscala.value = (h * renderer.getPixelRatio()) / 140;
    });
    obs.observe(container);

    let raf;
    let anterior = performance.now();
    const inicio = anterior;
    /* Para de desenhar quando o planeta sai da tela (o dossiê é longo) */
    let visivel = true;
    const pararObsTela = observarVisibilidade(container, v => {
        if (v === visivel) return;
        visivel = v;
        cancelAnimationFrame(raf);
        if (v) {
            anterior = performance.now();
            animar();
        }
    });
    function animar() {
        if (!visivel) return;
        raf = requestAnimationFrame(animar);
        const agora = performance.now();
        const dt = Math.min(0.05, (agora - anterior) / 1000);
        anterior = agora;
        const t = (agora - inicio) / 1000;

        if (!reduzido) {
            superficie.rotation.y += cfg.velocidade ?? 0.0024;
            if (nuvens) {
                nuvens.rotation.y += nuvens.userData.velocidade;
                if (nuvens.userData.segunda) nuvens.userData.segunda.rotation.y += nuvens.userData.segunda.userData.velocidade;
            }
            efeitos.forEach(f => f(dt));
            relampagos?.atualizar(dt);
        }

        /* Lava: superfície e atmosfera "respiram" com brilho incandescente */
        if (cfg.lava) {
            const pulso = 0.5 + 0.5 * Math.sin(t * 1.7) * Math.sin(t * 0.63 + 1.3);
            materiaisSuperficie.forEach(m => {
                if (!m.emissive) return;
                m.emissive.set(cfg.lava.cor || '#ff5a12');
                if (m.map && !m.emissiveMap) {
                    m.emissiveMap = m.map;
                    m.needsUpdate = true;
                }
                m.emissiveIntensity = (cfg.lava.minimo ?? 0.35) + pulso * (cfg.lava.variacao ?? 0.55);
            });
            if (atmosfera) atmosfera.uniforms.forca.value = (cfg.atmosfera.forca ?? 0.85) * (0.75 + pulso * 0.5);
        }

        controles.update();
        renderer.render(cena, camera);
    }
    animar();

    return () => {
        cancelAnimationFrame(raf);
        pararObsTela();
        obs.disconnect();
        controles.dispose();
        cena.traverse(obj => {
            obj.geometry?.dispose?.();
            if (obj.material) {
                [].concat(obj.material).forEach(m => {
                    m.map?.dispose?.();
                    m.dispose?.();
                });
            }
        });
        ambiente.dispose();
        pmrem.dispose();
        renderer.dispose();
        /* dispose() não devolve o contexto WebGL ao navegador: sem isso, depois de ~16
           planetas o Chrome derruba o contexto mais antigo (o do menu do Omnitrix). */
        renderer.forceContextLoss();
        renderer.domElement.remove();
    };
}
