// ChatBox.jsx
// Caja de chat con la IA: muestra la conversación, un campo para escribir y el botón Enviar.
// El historial vive en PortfolioContext (y en localStorage), así no se pierde al cambiar
// de vista ni al recargar. La llamada a la API está en src/services/iaService.js.

import { useEffect, useRef, useState } from 'react'
import { usePortfolio } from '../context/PortfolioContext.jsx'
import { enviarMensajeIA } from '../services/iaService.js'

export default function ChatBox() {
  // Historial global del chat y funciones para modificarlo.
  const { historialChat, agregarMensaje, limpiarChat } = usePortfolio()

  // Estado local: solo le importa a este componente.
  const [texto, setTexto] = useState('') // lo que el usuario está escribiendo
  const [escribiendo, setEscribiendo] = useState(false) // true mientras la IA responde
  const [error, setError] = useState('') // mensaje de error, si lo hay

  // Referencia al final de la lista para hacer scroll automático al último mensaje.
  const finRef = useRef(null)
  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [historialChat, escribiendo])

  async function enviar() {
    const pregunta = texto.trim()
    // No enviamos mensajes vacíos ni otro mensaje mientras la IA está respondiendo.
    if (!pregunta || escribiendo) return

    // Armamos el historial nuevo aquí porque el estado del contexto
    // no se actualiza hasta el siguiente render.
    const historialNuevo = [...historialChat, { rol: 'usuario', texto: pregunta }]
    agregarMensaje('usuario', pregunta)
    setTexto('')
    setError('')
    setEscribiendo(true)

    // try/catch: si falla la red, la API key o el límite gratuito, mostramos el error
    // en pantalla en lugar de romper la página.
    try {
      const respuesta = await enviarMensajeIA(historialNuevo)
      agregarMensaje('ia', respuesta)
    } catch (err) {
      setError(err.message || 'No se pudo conectar con la IA.')
    } finally {
      // Se ejecuta siempre, haya error o no: quitamos el "Escribiendo...".
      setEscribiendo(false)
    }
  }

  // Enviar con la tecla Enter. Shift + Enter permite hacer un salto de línea.
  function manejarTecla(evento) {
    if (evento.key === 'Enter' && !evento.shiftKey) {
      evento.preventDefault()
      enviar()
    }
  }

  // El formulario también envía al pulsar el botón.
  function manejarSubmit(evento) {
    evento.preventDefault()
    enviar()
  }

  return (
    <section className="chat" aria-label="Chat con el asistente de IA">
      <div className="chat__mensajes" aria-live="polite">
        {historialChat.length === 0 && (
          <p className="chat__vacio">
            Hola 👋 Pregúntame por los proyectos, habilidades o experiencia de Luis y Carlos.
          </p>
        )}

        {historialChat.map((mensaje, indice) => (
          <div key={indice} className={`chat__mensaje chat__mensaje--${mensaje.rol}`}>
            <span className="chat__autor">{mensaje.rol === 'usuario' ? 'Tú' : 'Asistente'}</span>
            <p>{mensaje.texto}</p>
          </div>
        ))}

        {escribiendo && <p className="chat__escribiendo">Escribiendo...</p>}
        <div ref={finRef} />
      </div>

      {error && (
        <p className="chat__error" role="alert">
          {error}
        </p>
      )}

      <form className="chat__formulario" onSubmit={manejarSubmit}>
        <label htmlFor="chat-texto" className="visualmente-oculto">
          Escribe tu mensaje
        </label>
        <textarea
          id="chat-texto"
          className="chat__input"
          rows={2}
          placeholder="Escribe tu pregunta y pulsa Enter..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={manejarTecla}
        />
        <div className="chat__acciones">
          <button type="submit" className="boton boton--primario" disabled={escribiendo || !texto.trim()}>
            Enviar
          </button>
          <button
            type="button"
            className="boton boton--secundario"
            onClick={limpiarChat}
            disabled={escribiendo || historialChat.length === 0}
          >
            Limpiar chat
          </button>
        </div>
      </form>
    </section>
  )
}
