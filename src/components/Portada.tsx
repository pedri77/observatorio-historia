import {useRef} from 'react';
import {mezcla, useFijado} from '../hooks/useFijado';
import {easeOutCubic, lerp, tramo} from '../lib/math';
import {nf} from '../lib/formato';

/*
 * Escena 1 · El titular · tipografía que se transforma · 320 svh · fondo noche → granate
 *   0.00 – 0.08  quieto; «Desliza» visible
 *   0.02 – 0.10  «Desliza» se apaga
 *   0.10 – 0.30  la bajada con las cifras del catálogo aparece
 *   0.30 – 0.62  el titular se encoge y sube; la interrogación se separa y crece hasta llenar
 *   0.62 – 0.86  la interrogación gira y se abre (escala hasta salir de la pantalla)
 *   0.70 – 0.86  entra la frase puente «Vamos de menos a más» y se queda hasta el final
 *   0.80 – 1.00  delantal: el fondo pasa a granate, color de la escena 2
 */
export function Portada({pruebas, resultados}: {pruebas: number; resultados: number}) {
  const caja = useRef<HTMLDivElement>(null);
  const titular = useRef<HTMLHeadingElement>(null);
  const bajada = useRef<HTMLParagraphElement>(null);
  const signo = useRef<HTMLSpanElement>(null);
  const pista = useRef<HTMLParagraphElement>(null);
  const etiqueta = useRef<HTMLParagraphElement>(null);
  const puente = useRef<HTMLParagraphElement>(null);
  const raiz = useFijado<HTMLElement>((p) => {
    pista.current!.style.opacity = String(1 - tramo(p, 0.02, 0.1));
    const b = easeOutCubic(tramo(p, 0.1, 0.3));
    bajada.current!.style.opacity = String(b);
    bajada.current!.style.transform = `translate3d(0, ${lerp(24, 0, b)}px, 0)`;
    const k = easeOutCubic(tramo(p, 0.3, 0.62));
    titular.current!.style.transform = `translate3d(0, ${lerp(0, -18, k)}vh, 0) scale(${lerp(1, 0.55, k)})`;
    titular.current!.style.opacity = String(1 - tramo(p, 0.55, 0.7));
    bajada.current!.style.opacity = String(b * (1 - tramo(p, 0.5, 0.62)));
    const g = tramo(p, 0.62, 0.86);
    signo.current!.style.opacity = String(tramo(p, 0.3, 0.45) * (1 - tramo(p, 0.84, 0.9)));
    signo.current!.style.transform = `translate(-50%, -50%) scale(${lerp(0.25, 1, k) * lerp(1, 9, g ** 2)}) rotate(${lerp(0, 18, g)}deg)`;
    etiqueta.current!.style.opacity = String(1 - tramo(p, 0.3, 0.4));
    const q = easeOutCubic(tramo(p, 0.7, 0.86));
    puente.current!.style.opacity = String(q);
    puente.current!.style.transform = `translate3d(0, ${lerp(30, 0, q)}px, 0)`;
    caja.current!.style.background = mezcla('#03071e', '#370617', tramo(p, 0.8, 1));
  });
  return (
    <section ref={raiz} style={{height: '320svh'}} aria-labelledby="t-portada">
      <div ref={caja} className="sticky top-0 h-pantalla overflow-hidden bg-noche">
        <span ref={signo} aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 font-display text-oro leading-none opacity-0" style={{fontSize: '70svh'}}>?</span>
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6">
          <p ref={etiqueta} className="mb-6 text-etiqueta uppercase text-crema">Observatorio de IA y seguridad · una historia en seis escenas</p>
          <h1 id="t-portada" ref={titular} className="origin-left font-display text-hero text-claro uppercase will-change-transform">
            ¿Puede una IA<br /><span className="text-oro">hackear?</span>
          </h1>
          <p ref={bajada} className="mt-8 max-w-xl text-lead text-crema opacity-0">
            Lo que cuentan <b className="text-claro cifras">{nf(resultados)}</b> resultados publicados de <b className="text-claro cifras">{nf(pruebas)}</b> pruebas. Sin titulares: con la letra pequeña de cada una.
          </p>
        </div>
        <p ref={puente} aria-hidden className="pointer-events-none absolute inset-x-6 top-1/2 -translate-y-1/2 text-center font-display text-display uppercase text-claro opacity-0">Vamos de menos a más</p>
        <p ref={pista} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-etiqueta uppercase text-crema">Desliza ↓</p>
      </div>
    </section>
  );
}
