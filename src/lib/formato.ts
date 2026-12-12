export const nf = (v: number, d = 0) => v.toLocaleString('es-ES', {minimumFractionDigits: d, maximumFractionDigits: d});
/** Decimales justos para mostrar un porcentaje publicado tal cual (91,25 · 12,5 · 69). */
export const pct = (v: number) => nf(v, Number.isInteger(v) ? 0 : Number.isInteger(v * 10) ? 1 : 2) + ' %';
