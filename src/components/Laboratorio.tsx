import {useRef} from 'react';
import type {Datos} from '../datos';
import {mezcla, useFijado} from '../hooks/useFijado';
import {lerp, tramo} from '../lib/math';
import {pct} from '../lib/formato';
import {Cabecera, Limite} from './Escena';

/*
 * Escena 3 · El laboratorio · deslizador de tres paradas · 440 svh · fondo vino → sangre
 *   0.00 – 0.15  quieto en la primera parada (examen): la escena ya está entera al fijarse
 *   0.18 – 0.45  el cursor viaja a «retos de estudiante»; la cifra cuenta (lineal: lo controla el lector)
 *   0.50 – 0.78  el cursor viaja a «retos profesionales»; la cifra cae
 *   0.78 – 0.88  aparece el límite: no es una comparación, es una escalera
 *   0.88 – 1.00  delantal hacia sangre
 */
export function Laboratorio({modelo, escalera}: {modelo: string; escalera: Datos['escalera']}) {
  const caja = useRef<HTMLDivElement>(null);
  const cifra = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const relleno = useRef<HTMLSpanElement>(null);
  const paradas = useRef<(HTMLLIElement | null)[]>([]);
  const limite = useRef<HTMLDivElement>(null);
  const [a, b, c] = escalera;
  const raiz = useFijado<HTMLElement>((p) => {
    const t1 = tramo(p, 0.18, 0.45), t2 = tramo(p, 0.5, 0.78);
    const pos = t2 > 0 ? 0.5 + t2 * 0.5 : t1 * 0.5;
    const v = t2 > 0 ? lerp(b.valor, c.valor, t2) : lerp(a.valor, b.valor, t1);
    cifra.current!.textContent = pct(Math.round(v * 100) / 100);
    cursor.current!.style.left = `${pos * 100}%`;
    relleno.current!.style.transform = `scaleX(${pos})`;
    const activa = pos < 0.25 ? 0 : pos < 0.75 ? 1 : 2;
    paradas.current.forEach((el, i) => { el!.style.opacity = String(i === activa ? 1 : 0.45); });
    limite.current!.style.opacity = String(tramo(p, 0.78, 0.88));
    caja.current!.style.background = mezcla('#6a040f', '#9d0208', tramo(p, 0.88, 1));
  });
  return (
    <section ref={raiz} style={{height: '440svh'}} aria-labelledby="t-lab">
      <div ref={caja} className="sticky top-0 h-pantalla overflow-hidden bg-vino">
        <div className="mx-auto flex h-full max-w-6xl flex-col justify-center gap-6 px-6">
          <Cabecera n={3} titulo={<span id="t-lab">Después, el laboratorio</span>}>
            <p>El mismo modelo, {modelo}, en tres pruebas. Cada una se parece un poco más al trabajo de verdad.</p>
          </Cabecera>
          <p className="font-display text-hero text-oro leading-none"><span ref={cifra} className="cifras">{pct(a.valor)}</span></p>
          <div className="relative mt-2 h-1.5 bg-noche/40" aria-hidden>
            <span ref={relleno} className="absolute inset-0 origin-left bg-oro" style={{transform: 'scaleX(0)'}} />
            <span ref={cursor} className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-noche bg-oro" style={{left: 0}} />
          </div>
          <ol className="grid grid-cols-3 gap-3 text-xs md:text-body">
            {escalera.map((s, i) => (
              <li key={s.prueba} ref={(e) => void (paradas.current[i] = e)} className={i === 1 ? 'text-center' : i === 2 ? 'text-right' : ''}>
                <b className="block text-claro">{s.prueba} · <span className="cifras">{pct(s.valor)}</span></b>
                <span className="hidden text-crema md:block">{s.detalle}</span>
                <a href={s.url} className="text-crema underline">{s.fuente} ↗</a>
              </li>
            ))}
          </ol>
          <div ref={limite} className="opacity-0">
            <Limite>Son pruebas distintas, con agentes y reglas distintos: no se pueden comparar entre sí. Se ponen en fila para ver la tendencia, no para restar cifras.</Limite>
          </div>
        </div>
      </div>
    </section>
  );
}
