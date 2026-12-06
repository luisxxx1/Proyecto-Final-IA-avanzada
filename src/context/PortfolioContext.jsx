// PortfolioContext.jsx
// Contexto global del portafolio.
// Sirve para compartir datos entre componentes sin pasar props de uno en uno.
// Por ahora guarda dos cosas: el historial del chat y el tema (claro u oscuro).

import { createContext, useContext, useEffect, useState } from 'react'

// Nombres con los que se guardan los datos en el navegador (localStorage).
const CLAVE_TEMA = 'portafolio-tema'
const CLAVE_CHAT = 'portafolio-chat'

// Lee el historial del chat guardado en una visita anterior.
// localStorage solo guarda texto, por eso usamos JSON.parse para volverlo arreglo.
// Si el dato está dañado o no es un arreglo, empezamos con el chat vacío.
function obtenerHistorialInicial() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CHAT))
    return Array.isArray(guardado) ? guardado : []
  } catch {
    return []
  }
}

// 1. Creamos el contexto. Empieza vacío; el Provider le pone el valor real.
const PortfolioContext = createContext(null)

// Decide el tema al abrir la página:
// primero el que el usuario eligió antes; si no hay, el del sistema operativo.
function obtenerTemaInicial() {
  const temaGuardado = localStorage.getItem(CLAVE_TEMA)
  if (temaGuardado === 'claro' || temaGuardado === 'oscuro') {
    return temaGuardado
  }
  const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefiereOscuro ? 'oscuro' : 'claro'
}

// 2. Provider: envuelve toda la app y entrega el estado global a sus hijos.
export function PortfolioProvider({ children }) {
  // Historial del chat: lista de mensajes con la forma { rol: 'usuario' | 'ia', texto }.
  // Vive aquí y no en la página Chat para que no se borre al cambiar de vista,
  // y se carga desde localStorage para que tampoco se borre al recargar la página.
  const [historialChat, setHistorialChat] = useState(obtenerHistorialInicial)

  // Tema actual. Pasamos la función (sin llamarla) para que se ejecute solo una vez.
  const [tema, setTema] = useState(obtenerTemaInicial)

  // Cada vez que cambia el tema: lo aplicamos a <html> y lo guardamos.
  // El CSS lee el atributo data-tema para cambiar los colores.
  useEffect(() => {
    document.documentElement.dataset.tema = tema
    localStorage.setItem(CLAVE_TEMA, tema)
  }, [tema])

  // Cada vez que cambia el historial lo guardamos como texto (JSON.stringify).
  useEffect(() => {
    localStorage.setItem(CLAVE_CHAT, JSON.stringify(historialChat))
  }, [historialChat])

  // Agrega un mensaje al final del historial.
  // Creamos un arreglo nuevo en lugar de modificar el anterior, como pide React.
  function agregarMensaje(rol, texto) {
    setHistorialChat((anterior) => [...anterior, { rol, texto }])
  }

  // Borra toda la conversación.
  function limpiarChat() {
    setHistorialChat([])
  }

  // Cambia de claro a oscuro y viceversa.
  function alternarTema() {
    setTema((actual) => (actual === 'claro' ? 'oscuro' : 'claro'))
  }

  // Todo lo que queda disponible para los componentes.
  const valor = {
    historialChat,
    agregarMensaje,
    limpiarChat,
    tema,
    alternarTema,
  }

  // En React 19 el propio contexto funciona como proveedor (antes era PortfolioContext.Provider).
  return <PortfolioContext value={valor}>{children}</PortfolioContext>
}

// 3. Hook propio para usar el contexto en una línea: const { tema } = usePortfolio()
// Si alguien lo usa fuera del Provider, avisa con un error claro.
// Lo dejamos en este archivo para tener todo el contexto junto; el linter solo
// advierte que la recarga en caliente (Fast Refresh) recarga este archivo completo.
// oxlint-disable-next-line react/only-export-components
export function usePortfolio() {
  const contexto = useContext(PortfolioContext)
  if (!contexto) {
    throw new Error('usePortfolio debe usarse dentro de <PortfolioProvider>')
  }
  return contexto
}
