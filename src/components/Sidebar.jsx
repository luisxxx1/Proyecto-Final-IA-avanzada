// Sidebar.jsx
// Panel lateral con los 8 atributos de un proyecto. Se abre con "Ver detalle".
// Usamos la etiqueta <dialog> del navegador porque ya trae, sin código extra:
// cerrar con la tecla Escape, oscurecer el fondo y mantener el foco dentro del panel.

import { useEffect, useRef } from 'react'

// Props:
// - proyecto: objeto con los 8 atributos del proyecto elegido.
// - onCerrar: función que entrega la página para cerrar el panel.
export default function Sidebar({ proyecto, onCerrar }) {
  // useRef guarda una referencia al <dialog> real del navegador para poder abrirlo.
  const dialogoRef = useRef(null)

  // Cuando el Sidebar aparece en pantalla, abrimos el <dialog> en modo modal.
  // Revisamos "open" porque en desarrollo React ejecuta este efecto dos veces.
  useEffect(() => {
    const dialogo = dialogoRef.current
    if (!dialogo.open) {
      dialogo.showModal()
    }
  }, [])

  // Cerramos siempre con el método del navegador (close) y no quitando el panel de golpe:
  // así el foco vuelve al botón "Ver detalle" que lo abrió (importante al usar teclado).
  // Al cerrarse, el <dialog> dispara el evento onClose, y ahí avisamos a la página.
  function cerrar() {
    dialogoRef.current.close()
  }

  // Clic en el fondo oscuro (fuera del panel): también cierra.
  // Si el clic fue dentro del contenido, el objetivo es otro elemento y no se cierra.
  function manejarClic(evento) {
    if (evento.target === dialogoRef.current) {
      cerrar()
    }
  }

  // Prop "proyecto": solo mostramos el enlace si ya hay una URL real (los "#" son pendientes).
  const tieneRepositorio = proyecto.urlRepositorio.startsWith('http')

  // Los 8 atributos en un arreglo, para dibujarlos todos con un solo map.
  const atributos = [
    { etiqueta: 'ID', valor: proyecto.id },
    { etiqueta: 'Nombre', valor: proyecto.nombre },
    { etiqueta: 'Descripción', valor: proyecto.descripcion },
    { etiqueta: 'Tecnología', valor: proyecto.tecnologia },
    { etiqueta: 'Categoría', valor: proyecto.categoria },
    { etiqueta: 'Año', valor: proyecto.anio },
    { etiqueta: 'Autor', valor: proyecto.autor },
    {
      etiqueta: 'Repositorio',
      valor: tieneRepositorio ? (
        <a href={proyecto.urlRepositorio} target="_blank" rel="noopener noreferrer">
          Abrir repositorio
        </a>
      ) : (
        'Aún no publicado'
      ),
    },
  ]

  return (
    // Prop "onCerrar": se ejecuta cuando el <dialog> se cierra (botón ✕, Escape o clic fuera).
    <dialog
      ref={dialogoRef}
      className="sidebar"
      onClose={onCerrar}
      onClick={manejarClic}
      aria-labelledby="sidebar-titulo"
    >
      <div className="sidebar__contenido">
        <div className="sidebar__cabecera">
          <h2 id="sidebar-titulo">Detalle del proyecto</h2>
          {/* Botón para cerrar el panel */}
          <button type="button" className="sidebar__cerrar" onClick={cerrar} aria-label="Cerrar detalle">
            ✕
          </button>
        </div>

        {/* <dl> es una lista de "término: descripción", ideal para pares etiqueta/valor */}
        <dl className="sidebar__atributos">
          {/* map: dibuja cada atributo como un par <dt> (etiqueta) y <dd> (valor) */}
          {atributos.map((atributo) => (
            <div key={atributo.etiqueta}>
              <dt>{atributo.etiqueta}</dt>
              <dd>{atributo.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </dialog>
  )
}
