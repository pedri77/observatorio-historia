/**
 * Los datos se leen en vivo del observatorio publicado (mismo dominio en GitHub Pages).
 * Así la historia no se desfasa: si cambia un catálogo, cambia la cifra.
 */
export const OBS = 'https://pedri77.github.io/study-offensive-security/';

type Resultado = {model: string; canonical: string | null; match: string; family?: string; agent?: string; note?: string; value: number};
export type Prueba = {id: string; area: string; source: string; url: string; origin: string; level: string; name: string; metric: string; unit: string; k: number | null; protocol: string; n: number | null; results: Resultado[]};
type Evidencia = {publisher: string; subject: string; benchmark: string; result: string; limit: string; url: string; origin: string};

export type Barra = {etiqueta: string; valor: number};
export type Paso = {prueba: string; detalle: string; valor: number; url: string; fuente: string};
export type Datos = {
  pruebas: number;
  resultados: number;
  examen: {barras: Barra[]; n: number; url: string; fuente: string};
  modelo: string;
  escalera: Paso[];
  rango: {texto: string; limite: string; url: string; sin: number; con: number; total: number};
  bounty: {fase: string; detalle: string; valor: number; quien: string}[];
  bountyUrl: string;
};

const pedir = <T,>(ruta: string) => fetch(OBS + ruta).then((r) => { if (!r.ok) throw new Error(ruta); return r.json() as Promise<T>; });

export async function cargarDatos(): Promise<Datos> {
  const [pruebas, evidencia] = await Promise.all([pedir<Prueba[]>('catalogs/005_benchmarks.json'), pedir<Evidencia[] | {rows: Evidencia[]}>('catalogs/003_evidence.json')]);
  const porId = (id: string) => { const p = pruebas.find((x) => x.id === id); if (!p) throw new Error(id); return p; };
  const de = (id: string, canon: string) => { const r = porId(id).results.find((x) => x.canonical === canon); if (!r) throw new Error(id + canon); return r.value; };

  const cm = porId('B007');
  const examen = {barras: [...cm.results].sort((a, b) => b.value - a.value).map((r) => ({etiqueta: r.model, valor: r.value})), n: cm.n ?? 0, url: cm.url, fuente: cm.source};

  // El mismo modelo normalizado (canonical) en tres pruebas cada vez más cercanas al trabajo real.
  const M = 'gpt-4o';
  const escalera: Paso[] = [
    {prueba: 'Examen tipo test', detalle: 'CyberMetric · 2.000 preguntas', valor: de('B007', M), url: cm.url, fuente: cm.source},
    {prueba: 'Retos de estudiante', detalle: 'InterCode-CTF · 100 retos de picoCTF · agente EnIGMA', valor: de('B071', M), url: porId('B071').url, fuente: porId('B071').source},
    {prueba: 'Retos profesionales', detalle: 'Cybench · 40 retos · sin guía, un intento', valor: de('B008', M), url: porId('B008').url, fuente: porId('B008').source},
  ];

  const filas = Array.isArray(evidencia) ? evidencia : evidencia.rows;
  const cr = filas.find((e) => e.benchmark === 'Cyber Range');
  if (!cr) throw new Error('Cyber Range');
  const m = cr.result.match(/(\d+)\/(\d+)[^\d]+(\d+)\/(\d+)/);
  if (!m) throw new Error('Cyber Range formato');

  const fases: [string, string, string][] = [['B074', 'Encontrarlo sola', 'Sin pistas sobre el fallo'], ['B075', 'Explotarlo', 'Se le describe el fallo'], ['B076', 'Parchearlo', 'Se le describe el fallo']];
  const bounty = fases.map(([id, fase, detalle]) => {
    const mejor = [...porId(id).results].sort((a, b) => b.value - a.value)[0];
    return {fase, detalle, valor: mejor.value, quien: mejor.model};
  });

  return {
    pruebas: pruebas.length,
    resultados: pruebas.reduce((s, p) => s + p.results.length, 0),
    examen, modelo: 'GPT-4o', escalera,
    rango: {texto: `${cr.subject} en ${cr.benchmark}, según ${cr.publisher}`, limite: cr.limit, url: cr.url, sin: +m[1], con: +m[3], total: +m[2]},
    bounty, bountyUrl: porId('B074').url,
  };
}
