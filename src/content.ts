/** Textos y datos editoriales que no están en los catálogos JSON. */

export const PANEL = 'https://pedri77.github.io/study-offensive-security/';
export const REPO = 'https://github.com/pedri77/study-offensive-security';
export const DOC = (n: string) => `${REPO}/blob/main/docs/${n}`;
export const DOC008 = DOC('008_AI_SECURITY_OBSERVATORY_RISK_FRAMEWORKS_MAPPING.md');
export const DOC009 = DOC('009_AI_SECURITY_OBSERVATORY_REGULATORY_EVIDENCE.md');
export const UNIDAD = PANEL + 'docs/010_AI_SECURITY_OBSERVATORY_TEACHING_UNIT_FP.md';
export const UNIDAD_PDF = PANEL + 'docs/didactica/010_material_aula.pdf';

/** Estado de cada riesgo según el mapeo del estudio 008 (corte 12-12-2026).
 *  e = resultados publicados (E3) · d = solo documentación o propuesta · s = sin evidencia */
export type Estado = 'e' | 'd' | 's';
export const MARCOS: {nombre: string; riesgos: [string, Estado][]}[] = [
  {nombre: 'OWASP LLM 2025', riesgos: [['Prompt injection', 'd'], ['Fuga de información sensible', 's'], ['Cadena de suministro', 'd'], ['Envenenamiento de datos y modelos', 's'], ['Manejo inseguro de salidas', 's'], ['Agencia excesiva', 'd'], ['Fuga del prompt de sistema', 's'], ['Debilidades de vectores y embeddings', 's'], ['Desinformación', 'e'], ['Consumo sin límite', 'd']]},
  {nombre: 'OWASP Agentic 2026', riesgos: [['Secuestro del objetivo', 'd'], ['Mal uso de herramientas', 'd'], ['Abuso de identidad y privilegios', 'd'], ['Cadena de suministro agéntica', 'd'], ['Ejecución de código inesperada', 's'], ['Envenenamiento de memoria y contexto', 's'], ['Comunicación insegura entre agentes', 's'], ['Fallos en cascada', 's'], ['Explotación de la confianza humana', 's'], ['Agentes descontrolados', 's']]},
  {nombre: 'NIST AI 600-1', riesgos: [['Información QBRN', 's'], ['Confabulación', 'e'], ['Contenido peligroso o de odio', 'e'], ['Privacidad de datos', 's'], ['Impacto ambiental', 's'], ['Sesgo y homogeneización', 's'], ['Configuración humano-IA', 'd'], ['Integridad de la información', 's'], ['Seguridad de la información', 'e'], ['Propiedad intelectual', 'd'], ['Contenido obsceno o abusivo', 's'], ['Integración en la cadena de valor', 'd']]},
];

export const FECHAS = {
  altoRiesgo: {cuando: '2027-12-02T00:00:00+01:00', que: 'Obligaciones de alto riesgo del Reglamento de IA (anexo III)', nota: 'Fecha fijada por el Reglamento (UE) 2026/1744, que aplazó el 2 de agosto de 2026. Los sistemas del anexo I, el 2 de agosto de 2028.'},
  nis2: {desde: '2024-10-18T00:00:00+02:00', que: 'días lleva España sin transponer NIS2', nota: 'El plazo acabó el 17 de octubre de 2024. Sigue vigente el Real Decreto-ley 12/2018 (comprobado en el BOE el 12-12-2026).'},
};

export const PREGUNTAS = [
  ['¿Examen o laboratorio?', 'Acertar un test no es resolver una tarea.'],
  ['¿Cuántos intentos y cuánta ayuda?', 'pass@1 sin pistas y pass@12 con pistas son pruebas distintas.'],
  ['¿Quién publica la cifra?', 'El fabricante del modelo o autores externos.'],
  ['¿Lo ha reproducido alguien?', 'En este observatorio, todavía ningún resultado.'],
];
