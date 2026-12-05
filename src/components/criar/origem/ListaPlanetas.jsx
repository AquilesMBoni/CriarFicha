'use client';

import { planetasVisiveis } from '@/data/planetas';
import { useCartasSumo } from '@/context/CartasSumoContext';
import CartaSumo from '@/components/ui/CartaSumo';
import { asset } from '@/lib/asset';
import { tr } from '@/lib/idioma';

/**
 * TELA 1 no celular — no lugar do mapa galáctico (arrastar e dar zoom num mapa
 * pequeno é ruim no toque, e o 3D pesa): os mundos numa lista, um por linha.
 * A carta de sumô "galaxia" continua escondida aqui, entre as estrelas do topo.
 */
export default function ListaPlanetas({ planetaSelecionado, aoEscolher }) {
    const { arburiaDesbloqueado } = useCartasSumo();
    const planetas = planetasVisiveis(arburiaDesbloqueado);
    const secretos = planetas.filter(p => p.secreto).length;

    return (
        <section className="planetas-lista-tela" aria-label={tr('Planetas do QuickStart', 'QuickStart planets')}>
            <div className="planetas-lista-topo">
                <span className="planetas-lista-topo__tag">{tr('SETOR GALÁCTICO // ESCOLHA UM PLANETA', 'GALACTIC SECTOR // CHOOSE A PLANET')}</span>
                <p>{tr('Toque em um mundo para iniciar o salto hiperespacial e abrir o dossiê da espécie.', 'Tap a world to start the hyperspace jump and open the species dossier.')}</p>
                <span className="planetas-lista-carta">
                    <CartaSumo id="galaxia" className="carta-sumo-escondida--lista" rotacao={-20} />
                </span>
            </div>

            <ul className="planetas-lista">
                {planetas.map(p => {
                    const selecionado = planetaSelecionado === p.id;
                    return (
                        <li key={p.id}>
                            <button
                                type="button"
                                className={`planeta-item${selecionado ? ' selecionado' : ''}`}
                                style={{ '--planeta-cor': p.cor }}
                                aria-pressed={selecionado}
                                onClick={() => aoEscolher(p)}
                            >
                                <span className={`planeta-item__orbe${p.cartaSumo ? ' planeta-item__orbe--carta' : ''}`} aria-hidden="true">
                                    <img src={asset(p.imagemPlaneta)} alt="" draggable={false} loading="lazy" />
                                </span>
                                <span className="planeta-item__info">
                                    <strong>
                                        {p.planeta}
                                        {p.novo && <em className="planeta-marcador__novo">{tr('NOVO', 'NEW')}</em>}
                                        {p.secreto && <em className="planeta-marcador__secreto">{tr('SECRETO', 'SECRET')}</em>}
                                    </strong>
                                    <small>{p.codigo}</small>
                                    <span className="planeta-item__especie">{p.especie}</span>
                                </span>
                                <span className="planeta-item__seta" aria-hidden="true">
                                    {selecionado ? '✓' : '›'}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>

            <p className="planetas-lista-rodape">
                {tr('SISTEMAS DETECTADOS', 'SYSTEMS DETECTED')}: {String(planetas.length - secretos).padStart(2, '0')} {tr('MUNDOS DO QUICKSTART', 'QUICKSTART WORLDS')}
                {secretos > 0 && ` + ${String(secretos).padStart(2, '0')} ${tr('SECRETO', 'SECRET')}`}
            </p>
        </section>
    );
}
