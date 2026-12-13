import {useEffect, useRef} from 'react';
import {DOC009, FECHAS, PANEL, PREGUNTAS, REPO, UNIDAD, UNIDAD_PDF} from '../content';
import {useAparecer} from '../hooks/useAparecer';
import {nf} from '../lib/formato';
import {Cabecera, Fuente} from './Escena';

/*
 * Escena 6 · Qué significa para ti · flujo normal (sin fijar) · fondo oro, texto tinta
 *   Contadores en vivo ligados a la hora real, no al scroll: cuenta atrás hasta el alto riesgo
 *   del Reglamento de IA y días de retraso de NIS2 en España. Después, cuatro preguntas para leer
 *   el próximo titular y la salida al panel.
 */
const D = 86400000;
function partes(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

export function ParaTi() {
  const raiz = useAparecer<HTMLElement>();
  const cuenta = useRef<(HTMLSpanElement | null)[]>([]);
  const retraso = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const fin = Date.parse(FECHAS.altoRiesgo.cuando), desde = Date.parse(FECHAS.nis2.desde);
    const tic = () => {
      const ahora = Date.now();
      partes(fin - ahora).forEach((v, i) => { const el = cuenta.current[i]; if (el) el.textContent = String(v).padStart(i ? 2 : 1, '0'); });
      if (retraso.current) retraso.current.textContent = nf(Math.floor((ahora - desde) / D));
    };
    tic();
    const id = setInterval(tic, 1000);
    return () => clearInterval(id);
  }, []);
  const unidades = ['días', 'horas', 'minutos', 'segundos'];
  return (
    <section ref={raiz} aria-labelledby="t-ti" className="bg-oro text-noche">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div data-aparece><Cabecera n={6} oscuro titulo={<span id="t-ti">Qué significa para ti</span>}><p>Mientras los laboratorios miden ataques, las normas que obligan a medir defensas ya tienen fecha.</p></Cabecera></div>
        <div data-aparece style={{'--i': 1} as React.CSSProperties} className="mt-12">
          <p className="text-etiqueta uppercase">Faltan</p>
          <p className="mt-2 flex flex-wrap gap-x-6 gap-y-2" role="timer" aria-live="off">
            {unidades.map((u, i) => (
              <span key={u} className="flex items-baseline gap-2">
                <span ref={(e) => void (cuenta.current[i] = e)} className="cifras font-display text-[clamp(3.5rem,11vw,9rem)] leading-none">0</span>
                <span className="text-body">{u}</span>
              </span>
            ))}
          </p>
          <p className="mt-3 max-w-2xl text-lead font-semibold">{FECHAS.altoRiesgo.que}: 2 de diciembre de 2027.</p>
          <p className="mt-2 max-w-2xl text-body">{FECHAS.altoRiesgo.nota}</p>
        </div>
        <div data-aparece style={{'--i': 2} as React.CSSProperties} className="mt-14 flex flex-wrap items-baseline gap-x-4">
          <span ref={retraso} className="cifras font-display text-[clamp(3rem,8vw,6rem)] leading-none">0</span>
          <span className="text-lead font-semibold">{FECHAS.nis2.que}</span>
          <p className="mt-2 basis-full max-w-2xl text-body">{FECHAS.nis2.nota}</p>
          <Fuente oscuro href={DOC009}>Estudio 009 · evidencia regulatoria</Fuente>
        </div>
        <div data-aparece style={{'--i': 3} as React.CSSProperties} className="mt-20">
          <h3 className="font-display text-display uppercase">Cómo leer el próximo titular</h3>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {PREGUNTAS.map(([q, r], i) => (
              <li key={q} className="rounded-xl bg-noche p-5 text-claro">
                <span className="font-display text-4xl text-oro">{i + 1}</span>
                <b className="mt-2 block text-lead">{q}</b>
                <span className="mt-1 block text-body text-crema">{r}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-body">
            <b>¿Das clase?</b> Estas cuatro preguntas son una unidad didáctica de tres sesiones para el curso de especialización en ciberseguridad de FP, con ficha, rúbrica y guía docente.{' '}
            <a className="font-semibold underline" href={UNIDAD}>Ver la unidad ↗</a>{' · '}
            <a className="font-semibold underline" href={UNIDAD_PDF}>Material de aula en PDF ↗</a>
          </p>
        </div>
        <div data-aparece style={{'--i': 4} as React.CSSProperties} className="mt-16 flex flex-wrap gap-4">
          <a href={PANEL} className="rounded-full bg-noche px-7 py-4 font-semibold text-oro">Abrir el observatorio</a>
          <a href={PANEL + '#benchmarks'} className="rounded-full border-2 border-noche px-7 py-4 font-semibold">Comparar pruebas</a>
          <a href={PANEL + '#glossary'} className="rounded-full border-2 border-noche px-7 py-4 font-semibold">Glosario</a>
        </div>
      </div>
      <footer className="border-t border-noche/25">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm">
          <p className="max-w-2xl">Cifras leídas en vivo de los catálogos del <a className="underline" href={PANEL}>observatorio</a>, corte documental del 12-12-2026. Resultados publicados por sus autores, sin reproducción independiente. Sin imágenes generadas con IA.</p>
          <a className="underline" href={REPO}>Código y datos ↗</a>
        </div>
      </footer>
    </section>
  );
}
