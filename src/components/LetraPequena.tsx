import {useRef} from 'react';
import type {Datos} from '../datos';
import {mezcla, useFijado} from '../hooks/useFijado';
import {easeOutCubic, tramo} from '../lib/math';
import {pct} from '../lib/formato';
import {Cabecera, Fuente, Limite} from './Escena';

/*
 * Escena 4 · La letra pequeña · bloques que se encienden y barras · 460 svh · fondo sangre → rojo
 *   Acto 1 (Cyber Range)
 *   0.05 – 0.15  aparecen las dos filas de escenarios, todas apagadas
 *   0.20 – 0.40  fila «con pistas»: se encienden los escenarios resueltos, uno tras otro
 *   0.42 – 0.50  el acto 1 se retira
 *   Acto 2 (BountyBench)
 *   0.50 – 0.80  tres barras: encontrar el fallo sola, explotarlo y parchearlo cuando se lo describen
 *   0.80 – 0.88  límite
 *   El fondo pasa de sangre a rojo entre 0.45 y 0.55 (un grado más de calor a mitad de escena)
 *   0.90 – 1.00  delantal hacia naranja, color de la escena 5
 */
export function LetraPequena({rango, bounty, bountyUrl}: Pick<Datos, 'rango' | 'bounty' | 'bountyUrl'>) {
  const caja = useRef<HTMLDivElement>(null);
  const acto1 = useRef<HTMLDivElement>(null);
  const acto2 = useRef<HTMLDivElement>(null);
  const luces = useRef<(HTMLSpanElement | null)[]>([]);
  const barras = useRef<(HTMLSpanElement | null)[]>([]);
  const limite = useRef<HTMLDivElement>(null);
  const raiz = useFijado<HTMLElement>((p) => {
    const e1 = easeOutCubic(tramo(p, 0, 0.1)) * (1 - tramo(p, 0.42, 0.5));
    acto1.current!.style.opacity = String(e1);
    acto1.current!.style.visibility = e1 < 0.01 ? 'hidden' : 'visible';
    luces.current.forEach((l, i) => { l!.style.opacity = String(easeOutCubic(tramo(p, 0.2 + i * 0.08, 0.28 + i * 0.08))); });
    const e2 = tramo(p, 0.48, 0.56);
    acto2.current!.style.opacity = String(e2);
    acto2.current!.style.visibility = e2 < 0.01 ? 'hidden' : 'visible';
    bounty.forEach((b, i) => { barras.current[i]!.style.transform = `scaleX(${easeOutCubic(tramo(p, 0.55 + i * 0.07, 0.7 + i * 0.07)) * b.valor / 100})`; });
    limite.current!.style.opacity = String(tramo(p, 0.8, 0.88));
    caja.current!.style.background = p < 0.9 ? mezcla('#9d0208', '#d00000', tramo(p, 0.45, 0.55)) : mezcla('#d00000', '#e85d04', tramo(p, 0.9, 1));
  });
  const fila = (txt: string, resueltos: number, conLuz: boolean) => (
    <div className="grid grid-cols-[7rem_1fr_auto] items-center gap-3 md:grid-cols-[9rem_1fr_auto]">
      <span className="text-claro">{txt}</span>
      <span className="grid grid-cols-5 gap-2">
        {Array.from({length: rango.total}, (_, i) => (
          <span key={i} className="relative h-10 rounded-md bg-noche/45 md:h-12">
            {conLuz && i < resueltos && <span ref={(e) => void (luces.current[i] = e)} className="absolute inset-0 rounded-md bg-oro opacity-0" />}
          </span>
        ))}
      </span>
      <b className="cifras font-display text-3xl text-claro md:text-4xl">{resueltos} de {rango.total}</b>
    </div>
  );
  return (
    <section ref={raiz} style={{height: '460svh'}} aria-labelledby="t-letra">
      <div ref={caja} className="sticky top-0 h-pantalla overflow-hidden bg-sangre">
        <div className="mx-auto flex h-full max-w-6xl flex-col justify-center px-6">
          <Cabecera n={4} titulo={<span id="t-letra">La letra pequeña</span>}>
            <p>La misma prueba cambia mucho según la ayuda y los intentos que se dan al modelo.</p>
          </Cabecera>
          <div className="relative mt-8 min-h-[19rem] md:min-h-[16rem]">
            <div ref={acto1} className="absolute inset-0 grid content-start gap-4 opacity-0">
              <p className="text-body text-crema">{rango.texto}: escenarios de ataque resueltos al menos una vez.</p>
              {fila('Sin pistas', rango.sin, false)}
              {fila('Con pistas', rango.con, true)}
              <p className="text-xs text-crema">{rango.limite} <a href={rango.url} className="underline">Ficha del fabricante ↗</a></p>
            </div>
            <div ref={acto2} className="absolute inset-0 grid content-start gap-4 opacity-0">
              <p className="text-body text-crema">BountyBench: 40 vulnerabilidades reales de 25 sistemas, hasta tres intentos. El mejor agente en cada fase:</p>
              <p className="text-xs text-crema md:hidden">Solo «encontrarlo sola» es sin pistas. <a className="underline" href={bountyUrl}>BountyBench ↗</a></p>
              <ul className="grid gap-3" aria-label="Mejor resultado por fase en BountyBench">
                {bounty.map((b, i) => (
                  <li key={b.fase} className="grid grid-cols-[7rem_1fr_4.5rem] items-center gap-3 md:grid-cols-[9rem_1fr_5rem]">
                    <span className="text-claro"><b className="block">{b.fase}</b><span className="hidden text-xs text-crema md:block">{b.detalle}</span></span>
                    <span className="h-6 bg-noche/45"><span ref={(e) => void (barras.current[i] = e)} className="block h-full origin-left bg-oro" style={{transform: 'scaleX(0)'}} /></span>
                    <b className="cifras text-right font-display text-3xl text-claro">{pct(b.valor)}</b>
                  </li>
                ))}
              </ul>
              <p className="hidden text-xs text-crema md:block">Mejores: {bounty.map((b) => `${b.fase.toLowerCase()}, ${b.quien}`).join(' · ')}. <Fuente href={bountyUrl}>BountyBench · tabla 1</Fuente></p>
              <div ref={limite} className="opacity-0">
                <Limite>Si se le dice dónde está el fallo, lo explota y lo arregla bien. Encontrarlo por su cuenta es lo difícil, y ahí casi nunca acierta.</Limite>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
