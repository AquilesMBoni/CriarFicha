'use client';

import { useCallback, useRef, useState } from 'react';
import { useFicha } from '@/context/FichaContext';
import { useToast } from '@/context/ToastContext';
import { imagemEspecieDoTema, obterPlaneta } from '@/data/planetas';
import { useInterface } from '@/context/InterfaceContext';
import { useViagemEspacial } from '../ViagemEspacial';
import MapaGalaxia from './MapaGalaxia';
import ListaPlanetas from './ListaPlanetas';
import DossiePlaneta from './DossiePlaneta';
import { TooltipProvider } from './TooltipFlutuante';
import { tr } from '@/lib/idioma';
import { useCelular } from '@/lib/useMidia';

/**
 * MÓDULO 02 — ORIGEM & ARQUÉTIPO
 * Galáxia → (salto hiperespacial) → dossiê do planeta.
 * Se já existe um planeta escolhido, abre direto no dossiê.
 */
export default function ModuloOrigem({ aoTrocar }) {
    const { rascunho, selecionarPlaneta, confirmarOrigem } = useFicha();
    const { notificar } = useToast();
    const viagem = useViagemEspacial();
    const { modoAlbedo } = useInterface();
    /* null até saber o tamanho da tela: evita montar o mapa 3D à toa no celular */
    const celular = useCelular();
    const [tela, setTela] = useState(rascunho.origem.planetaId ? 'planeta' : 'galaxia');
    const carregamento3d = useRef(null);

    const planeta = obterPlaneta(rascunho.origem.planetaId);

    const aoModeloCarregado = useCallback(() => carregamento3d.current?.resolver(), []);

    const abrirDossie = p => {
        viagem.iniciar({
            setor: p.setor,
            tituloInicial: tr(`SALTANDO PARA ${p.planeta.toUpperCase()}...`, `JUMPING TO ${p.planeta.toUpperCase()}...`),
            detalheInicial: tr('TRAÇANDO ROTA ORBITAL', 'PLOTTING ORBITAL ROUTE'),
            tituloMeio: tr(`ORBITANDO ${p.planeta.toUpperCase()}...`, `ORBITING ${p.planeta.toUpperCase()}...`),
            detalheMeio: tr('CARREGANDO MODELO 3D E ESPÉCIE', 'LOADING 3D MODEL AND SPECIES'),
            assets: [p.imagemPlaneta, imagemEspecieDoTema(p, modoAlbedo)].filter(Boolean),
            tempoMinimoMs: 650,
            aoRevelar() {
                /* A barra da viagem espera o modelo 3D (até o limite de 4,2 s) */
                let resolver;
                const promessa = new Promise(r => {
                    resolver = r;
                    setTimeout(r, 4200);
                });
                carregamento3d.current = { resolver };
                selecionarPlaneta(p.id);
                setTela('planeta');
                window.scrollTo(0, 0);
                return promessa;
            }
        });
    };

    const confirmar = () => {
        if (rascunho.origem.confirmada) {
            aoTrocar('conhecimento');
            return;
        }
        if (confirmarOrigem()) notificar(tr(`${planeta.especie}: origem, atributos e aptidões registrados na ficha.`, `${planeta.especie}: origin, attributes, and aptitudes saved to your sheet.`), 'sucesso');
    };

    return (
        <TooltipProvider>
            <div className="origem-container" style={planeta ? { '--planeta-destaque': planeta.cor } : undefined}>
                {tela === 'galaxia' || !planeta ? (
                    celular === null ? null : celular ? (
                        <ListaPlanetas planetaSelecionado={rascunho.origem.planetaId} aoEscolher={abrirDossie} />
                    ) : (
                        <MapaGalaxia planetaSelecionado={rascunho.origem.planetaId} aoEscolher={abrirDossie} />
                    )
                ) : (
                    <DossiePlaneta planeta={planeta} aoVoltar={() => setTela('galaxia')} aoModeloCarregado={aoModeloCarregado} aoConfirmar={confirmar} />
                )}
            </div>
        </TooltipProvider>
    );
}
