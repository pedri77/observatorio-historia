import {useRef} from 'react';
import {DOC008, MARCOS} from '../content';
import {mezcla, useFijado} from '../hooks/useFijado';
import {easeOutCubic, tramo} from '../lib/math';
import {Cabecera, Fuente, Limite} from './Escena';

/*
 * Escena 5 · Lo que nadie mide · rejilla que se monta y se apaga · 400 svh · fondo naranja, texto tinta
 *   0.04 – 0.40  las 32 casillas de riesgo entran una a una (OWASP LLM, OWASP Agentic, NIST)
 *   0.45 – 0.70  se revela el estado: solo las casillas con resultados quedan rellenas;
 *                las documentales se quedan a medias y las vacías pasan a contorno
 *   0.62 – 0.75  aparecen los recuentos y el límite
 *   0.88 – 1.00  delantal hacia oro
 */
const ESTILO = {e: '', d: '', s: 'outline outline-1 outline-noche/60'};
const LEYENDA = {e: 'Resultados publicados', d: 'Solo documentación o propuesta', s: 'Sin evidencia'};

export function SinMedir() {
  const caja = useRef<HTMLDivElement>(null);
  const celdas = useRef<(HTMLLIElement | null)[]>([]);
  const fondos = useRef<(HTMLSpanElement | null)[]>([]);
  const cuentas = useRef<HTMLDivElement>(null);
  const todas = MARCOS.flatMap((m) => m.riesgos);
  const n = {e: 0, d: 0, s: 0};
  todas.forEach(([, e]) => n[e]++);
  const raiz = useFijado<HTMLElement>((p) => {
    const revela = easeOutCubic(tramo(p, 0.45, 0.7));
    todas.forEach(([, est], i) => {
      const a = 0.04 + (i / todas.length) * 0.28;
      const k = easeOutCubic(tramo(p, a, a + 0.08));
      celdas.current[i]!.style.opacity = String(k);
      celdas.current[i]!.style.transform = `translate3d(0, ${(1 - k) * 14}px, 0)`;
      // Antes de revelar, todas parecen llenas: así se ve cuánto se vacía.
      const f = fondos.current[i]!;
      f.style.background = est === 'd' ? mezcla('#03071e', '#fbd3a8', revela) : '#03071e';
      f.style.opacity = String(est === 's' ? 1 - revela : 1);
      celdas.current[i]!.style.color = est === 'e' || revela < 0.5 ? '#ffba08' : '#03071e';
    });
    cuentas.current!.style.opacity = String(tramo(p, 0.62, 0.75));
    caja.current!.style.background = mezcla('#e85d04', '#ffba08', tramo(p, 0.88, 1));
  });
  let i = -1;
  return (
    <section ref={raiz} style={{height: '400svh'}} aria-labelledby="t-mide">
      <div ref={caja} className="sticky top-0 h-pantalla overflow-hidden bg-naranja text-noche">
        <div className="mx-auto grid h-full max-w-6xl content-center gap-6 px-6 md:grid-cols-[0.9fr_1.3fr]">
          <div>
            <Cabecera n={5} oscuro titulo={<span id="t-mide">Lo que nadie mide</span>}>
              <p>Cruzamos todo el observatorio con {todas.length} riesgos de tres marcos de referencia. La pregunta ya no es si la IA ataca, sino si alguien ha medido cómo defenderse.</p>
            </Cabecera>
            <div ref={cuentas} className="opacity-0">
              <dl className="mt-5 grid grid-cols-3 gap-3">
                {(['e', 'd', 's'] as const).map((k) => (
                  <div key={k}><dt className="text-xs">{LEYENDA[k]}</dt><dd className="cifras font-display text-5xl">{n[k]}</dd></div>
                ))}
              </dl>
              <Limite oscuro>Casi todo lo publicado mide capacidad de ataque. Sobre defensas, fugas de datos o agentes descontrolados, no hay resultados.</Limite>
              <Fuente oscuro href={DOC008}>Estudio 008 · mapeo a marcos de riesgo</Fuente>
            </div>
          </div>
          <div className="grid gap-3 md:gap-4">
            {MARCOS.map((m) => (
              <div key={m.nombre}>
                <p className="mb-1.5 text-etiqueta uppercase">{m.nombre}</p>
                <ul className="grid grid-cols-10 gap-1 md:grid-cols-6 md:gap-1.5">
                  {m.riesgos.map(([nombre, est]) => {
                    i++;
                    const j = i;
                    return (
                      <li key={nombre} ref={(e) => void (celdas.current[j] = e)} title={nombre} className={`relative flex min-h-7 items-end rounded md:min-h-14 md:rounded-md md:p-1.5 md:text-[11px] md:leading-tight ${ESTILO[est]}`} style={{opacity: 0}}>
                        <span ref={(e) => void (fondos.current[j] = e)} aria-hidden className="absolute inset-0 rounded-md bg-noche" />
                        <span className="relative"><span className="sr-only">{LEYENDA[est]}: </span><span className="sr-only md:not-sr-only">{nombre}</span></span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
