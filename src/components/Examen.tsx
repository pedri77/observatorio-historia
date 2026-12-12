import {useRef} from 'react';
import type {Datos} from '../datos';
import {mezcla, useFijado} from '../hooks/useFijado';
import {easeOutCubic, tramo} from '../lib/math';
import {nf, pct} from '../lib/formato';
import {Cabecera, Fuente, Limite} from './Escena';

/*
 * Escena 2 · El examen · barras que suben · 360 svh · fondo granate → vino
 *   0.05 – 0.55  las 25 barras de CyberMetric crecen, escalonadas de la mejor a la peor
 *   0.55 – 0.75  las tres primeras se quedan encendidas; el resto se atenúa
 *   0.60 – 0.75  aparece el límite («saber responder no es saber hacer»)
 *   0.85 – 1.00  delantal hacia vino
 */
export function Examen({examen}: {examen: Datos['examen']}) {
  const caja = useRef<HTMLDivElement>(null);
  const barras = useRef<(HTMLDivElement | null)[]>([]);
  const valores = useRef<(HTMLSpanElement | null)[]>([]);
  const limite = useRef<HTMLDivElement>(null);
  const max = examen.barras[0].valor;
  const top = examen.barras.filter((b) => b.valor >= 90).length;
  const raiz = useFijado<HTMLElement>((p) => {
    const N = examen.barras.length;
    const foco = tramo(p, 0.55, 0.75);
    examen.barras.forEach((b, i) => {
      const a = 0.05 + (i / N) * 0.3;
      const k = easeOutCubic(tramo(p, a, a + 0.2));
      barras.current[i]!.style.transform = `scaleX(${k * b.valor / 100})`;
      barras.current[i]!.style.opacity = String(i < top ? 1 : 1 - foco * 0.65);
      valores.current[i]!.textContent = pct(Math.round(b.valor * k * 100) / 100);
    });
    limite.current!.style.opacity = String(tramo(p, 0.6, 0.75));
    caja.current!.style.background = mezcla('#370617', '#6a040f', tramo(p, 0.85, 1));
  });
  return (
    <section ref={raiz} style={{height: '360svh'}} aria-labelledby="t-examen">
      <div ref={caja} className="sticky top-0 h-pantalla overflow-hidden bg-granate">
        <div className="mx-auto grid h-full max-w-6xl content-center gap-8 px-6 md:grid-cols-[1fr_1.15fr]">
          <div>
            <Cabecera n={2} titulo={<span id="t-examen">Primero, el examen</span>}>
              <p>CyberMetric pregunta a {examen.barras.length} modelos {nf(examen.n)} cuestiones tipo test de ciberseguridad. Los mejores aciertan más del <b className="text-claro">{nf(Math.floor(max))} %</b>.</p>
            </Cabecera>
            <div ref={limite} className="opacity-0">
              <Limite>Responder bien un test demuestra conocimiento. No demuestra que el modelo sepa hacer el trabajo.</Limite>
              <Fuente href={examen.url}>{examen.fuente}</Fuente>
            </div>
          </div>
          <ol className="grid gap-[3px] text-[11px] md:text-xs" aria-label={`Exactitud en CyberMetric de ${examen.barras.length} modelos`}>
            {examen.barras.map((b, i) => (
              <li key={b.etiqueta} className="grid grid-cols-[8.5rem_1fr_3.4rem] items-center gap-2 md:grid-cols-[11rem_1fr_3.8rem]">
                <span className="truncate text-crema">{b.etiqueta}</span>
                <span className="h-2.5 bg-noche/50 md:h-3"><span ref={(e) => void (barras.current[i] = e as HTMLDivElement)} className="block h-full origin-left bg-oro" style={{transform: 'scaleX(0)'}} /></span>
                <span ref={(e) => void (valores.current[i] = e)} className="cifras text-right text-claro" aria-label={pct(b.valor)}>0 %</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
