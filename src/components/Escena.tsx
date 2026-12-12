import type {ReactNode} from 'react';

/** Cabecera común: número de escena, titular y texto. `oscuro` = texto tinta sobre fondo claro. */
export function Cabecera({n, titulo, children, oscuro}: {n: number; titulo: ReactNode; children?: ReactNode; oscuro?: boolean}) {
  return (
    <header>
      <p className={`text-etiqueta uppercase ${oscuro ? 'text-noche/80' : 'text-crema'}`}>Escena {n} de 6</p>
      <h2 className={`mt-3 font-display text-display uppercase ${oscuro ? 'text-noche' : 'text-claro'}`}>{titulo}</h2>
      {children && <div className={`mt-4 max-w-xl text-body ${oscuro ? 'text-noche' : 'text-crema'}`}>{children}</div>}
    </header>
  );
}

export function Limite({children, oscuro}: {children: ReactNode; oscuro?: boolean}) {
  return <p className={`limite mt-5 max-w-xl text-body ${oscuro ? 'text-noche' : 'text-oro'}`}>{children}</p>;
}

export function Fuente({href, children, oscuro}: {href: string; children: ReactNode; oscuro?: boolean}) {
  return <a href={href} className={`mt-3 inline-block text-etiqueta uppercase underline ${oscuro ? 'text-noche' : 'text-crema'}`}>{children} ↗</a>;
}
