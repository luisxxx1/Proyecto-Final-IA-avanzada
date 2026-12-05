// Paginacion.jsx
// Botones para moverse entre páginas: "Anterior", un botón por número de página y "Siguiente".

// Props:
// - paginaActual:    página que se está mostrando (empieza en 1).
// - totalPaginas:    cuántas páginas hay en total.
// - onCambiarPagina: función que recibe el número de la página a la que se quiere ir.
export default function Paginacion({ paginaActual, totalPaginas, onCambiarPagina }) {
  // Prop "totalPaginas": si todo cabe en una página, no hace falta mostrar los botones.
  if (totalPaginas <= 1) {
    return null
  }

  // Arreglo [1, 2, 3, ...] con un número por página, para dibujar un botón por cada uno.
  const numeros = Array.from({ length: totalPaginas }, (_, indice) => indice + 1)

  return (
    <nav className="paginacion" aria-label="Paginación de proyectos">
      {/* "disabled": no se puede retroceder desde la primera página */}
      <button
        type="button"
        className="paginacion__boton"
        disabled={paginaActual === 1}
        onClick={() => onCambiarPagina(paginaActual - 1)}
      >
        ← Anterior
      </button>

      {/* map: convierte cada número en un botón. El de la página actual se resalta */}
      {numeros.map((numero) => (
        <button
          key={numero}
          type="button"
          className={
            numero === paginaActual ? 'paginacion__boton paginacion__boton--activo' : 'paginacion__boton'
          }
          // aria-current le dice al lector de pantalla cuál es la página actual
          aria-current={numero === paginaActual ? 'page' : undefined}
          onClick={() => onCambiarPagina(numero)}
        >
          {numero}
        </button>
      ))}

      {/* "disabled": no se puede avanzar desde la última página */}
      <button
        type="button"
        className="paginacion__boton"
        disabled={paginaActual === totalPaginas}
        onClick={() => onCambiarPagina(paginaActual + 1)}
      >
        Siguiente →
      </button>
    </nav>
  )
}
