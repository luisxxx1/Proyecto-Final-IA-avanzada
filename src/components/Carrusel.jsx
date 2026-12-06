// Carrusel.jsx
// Carrusel hecho a mano (sin librerías): muestra una diapositiva a la vez,
// avanza sola cada 5 segundos y tiene botones anterior/siguiente e indicadores.

import { useEffect, useState } from 'react'

// Tiempo que dura cada diapositiva en pantalla, en milisegundos.
const INTERVALO_MS = 5000

// Props:
// - diapositivas: arreglo de objetos { id, icono, titulo, texto }.
export default function Carrusel({ diapositivas }) {
  // useState: índice de la diapositiva visible (0 = la primera).
  const [indice, setIndice] = useState(0)
  // useState: true mientras el mouse o el foco del teclado están sobre el carrusel.
  // Así el usuario puede leer con calma sin que la diapositiva cambie.
  const [pausado, setPausado] = useState(false)

  const total = diapositivas.length

  // El operador % (módulo) hace que el índice "dé la vuelta":
  // después de la última (3) sigue la primera (0), y antes de la primera va la última.
  function irSiguiente() {
    setIndice((actual) => (actual + 1) % total)
  }

  function irAnterior() {
    setIndice((actual) => (actual - 1 + total) % total)
  }

  // useEffect: avance automático con setInterval.
  useEffect(() => {
    if (pausado) return

    const id = setInterval(() => {
      setIndice((actual) => (actual + 1) % total)
    }, INTERVALO_MS)

    // Función de limpieza (ciclo de vida del componente):
    // React la ejecuta cuando el componente se desmonta (el usuario se va de la página)
    // y también antes de volver a ejecutar este efecto (cuando cambia "indice" o "pausado").
    // Si no limpiáramos el intervalo, seguiría corriendo en segundo plano después de salir
    // de la página (fuga de memoria) y, al volver, se acumularían varios intervalos
    // a la vez, haciendo que el carrusel salte diapositivas cada vez más rápido.
    return () => clearInterval(id)

    // Incluimos "indice" para que el temporizador vuelva a empezar desde cero
    // cuando el usuario cambia de diapositiva con los botones.
  }, [indice, pausado, total])

  const actual = diapositivas[indice]

  return (
    <section
      className="carrusel"
      aria-roledescription="carrusel"
      aria-label="Lo que aportamos"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      {/* Diapositiva visible. "key" hace que React la vuelva a crear al cambiar,
          así se repite la animación de entrada definida en CSS. */}
      <article
        key={actual.id}
        className="carrusel__diapositiva"
        aria-roledescription="diapositiva"
        aria-label={`${indice + 1} de ${total}`}
      >
        <span className="carrusel__icono" aria-hidden="true">
          {actual.icono}
        </span>
        <h3>{actual.titulo}</h3>
        <p>{actual.texto}</p>
      </article>

      <div className="carrusel__controles">
        <button type="button" className="carrusel__flecha" onClick={irAnterior} aria-label="Diapositiva anterior">
          ‹
        </button>

        {/* Indicadores: un punto por diapositiva; el activo se resalta y permite saltar a cualquiera */}
        <div className="carrusel__indicadores">
          {diapositivas.map((diapositiva, i) => (
            <button
              key={diapositiva.id}
              type="button"
              className={i === indice ? 'carrusel__punto carrusel__punto--activo' : 'carrusel__punto'}
              onClick={() => setIndice(i)}
              aria-label={`Ir a la diapositiva ${i + 1}: ${diapositiva.titulo}`}
              aria-current={i === indice ? 'true' : undefined}
            />
          ))}
        </div>

        <button type="button" className="carrusel__flecha" onClick={irSiguiente} aria-label="Diapositiva siguiente">
          ›
        </button>
      </div>
    </section>
  )
}
