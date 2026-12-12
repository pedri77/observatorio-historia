import {useEffect, useState} from 'react';
import {Examen} from './components/Examen';
import {Laboratorio} from './components/Laboratorio';
import {LetraPequena} from './components/LetraPequena';
import {ParaTi} from './components/ParaTi';
import {Portada} from './components/Portada';
import {SinMedir} from './components/SinMedir';
import {PANEL} from './content';
import {cargarDatos, type Datos} from './datos';
import {useMovimientoReducido} from './hooks/useMovimientoReducido';
import {iniciarScroll} from './lib/scroll';

/*
 * Proyecto: ¿Puede una IA hackear? (historia del Observatorio de IA y seguridad)
 * Metáfora: la temperatura sube. Cada escena es un grado más de la paleta fuego,
 * de la noche (#03071e) al oro (#ffba08), y cada escena acaba en el color de la siguiente.
 */
export default function App() {
  const reducido = useMovimientoReducido();
  const [datos, setDatos] = useState<Datos | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => { cargarDatos().then(setDatos, () => setError(true)); }, []);
  useEffect(() => (datos ? iniciarScroll(reducido) : undefined), [reducido, datos]);
  if (error) return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <p className="max-w-md text-lead">No se han podido leer los datos del observatorio. <a className="text-oro underline" href={PANEL}>Ábrelo directamente</a>.</p>
    </main>
  );
  if (!datos) return <main className="grid min-h-svh place-items-center" aria-busy="true"><p className="font-display text-4xl text-oro">Cargando datos…</p></main>;
  return (
    <main>
      <Portada pruebas={datos.pruebas} resultados={datos.resultados} />
      <Examen examen={datos.examen} />
      <Laboratorio modelo={datos.modelo} escalera={datos.escalera} />
      <LetraPequena rango={datos.rango} bounty={datos.bounty} bountyUrl={datos.bountyUrl} />
      <SinMedir />
      <ParaTi />
    </main>
  );
}
