import {useEffect, useRef} from 'react';
import {progresoFijado} from '../lib/math';
import {enCadaFotograma} from '../lib/scroll';
import {useMovimientoReducido} from './useMovimientoReducido';

/**
 * Esqueleto de sección fijada: llama a `pintar(p)` en el bucle rAF solo cuando p cambia.
 * Con movimiento reducido no hay suavizado de Lenis, pero el movimiento ligado al scroll
 * se mantiene porque lo controla el usuario.
 */
export function useFijado<T extends HTMLElement>(pintar: (p: number) => void) {
  const raiz = useRef<T>(null);
  const ref = useRef(pintar);
  ref.current = pintar;
  useMovimientoReducido();
  useEffect(() => {
    let anterior = -1;
    return enCadaFotograma(() => {
      const el = raiz.current;
      if (!el) return;
      const {p, visible} = progresoFijado(el);
      if (!visible || Math.abs(p - anterior) < 0.00005) return;
      anterior = p;
      ref.current(p);
    });
  }, []);
  return raiz;
}

/** Mezcla dos colores hex. Sirve para el «delantal»: cada escena acaba en el color de la siguiente. */
export function mezcla(a: string, b: string, t: number) {
  const x = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return '#' + [0, 1, 2].map((i) => Math.round(x(a, i) + (x(b, i) - x(a, i)) * t).toString(16).padStart(2, '0')).join('');
}
