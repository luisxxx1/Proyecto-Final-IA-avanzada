// iaService.js
// Servicio que se comunica con la API de Google Gemini.
// Está separado de los componentes para que ChatBox solo se encargue de mostrar
// la conversación; si mañana cambiamos de proveedor de IA, solo se toca este archivo.
//
// Documentación oficial usada (diciembre de 2026):
//   https://ai.google.dev/api/generate-content
//   Endpoint: POST https://generativelanguage.googleapis.com/v1beta/models/{modelo}:generateContent

// ---------------------------------------------------------------------------
// Configuración leída desde variables de entorno (archivo .env, que NO se sube a GitHub).
// En Vite solo se exponen al navegador las variables que empiezan con VITE_.
// ---------------------------------------------------------------------------
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

// Si no se define el modelo, usamos gemini-3.5-flash-lite: es estable y su plan
// gratuito no cobra ni la entrada ni la salida.
const MODELO = import.meta.env.VITE_GEMINI_MODEL || 'gemini-3.5-flash-lite'

const URL_BASE = 'https://generativelanguage.googleapis.com/v1beta/models'

// ---------------------------------------------------------------------------
// Prompt engineering: mensaje de sistema.
// Define el rol del asistente, el idioma, la longitud y los temas permitidos.
// Gemini lo recibe aparte (systemInstruction), así el usuario no puede "borrarlo"
// escribiendo en el chat y no ocupa un lugar dentro del historial.
// ---------------------------------------------------------------------------
const MENSAJE_SISTEMA =
  'Eres el asistente del portafolio de Luis Jimenez y Carlos Camacho, estudiantes de la ' +
  'UNIAJC. Luis es analista de sistemas en Claro y fundó SnakeDev, una startup de tecnología ' +
  'que crea soluciones de software a la medida para negocios. Carlos trabaja en Carvajal. ' +
  'Respondes en español, breve (máximo 3 frases), solo sobre sus proyectos, habilidades, ' +
  'experiencia y cómo contactarlos.'

// ---------------------------------------------------------------------------
// Optimización de tokens.
// Cada token que se envía o se recibe cuenta para el límite del plan gratuito,
// así que controlamos los dos lados:
//
// 1. MAX_MENSAJES_HISTORIAL: solo mandamos los últimos 6 mensajes (unas 3 preguntas
//    y 3 respuestas). La conversación completa se sigue guardando en pantalla, pero
//    a la IA no le enviamos todo: con 6 mensajes tiene contexto suficiente para
//    seguir el hilo y cada petición pesa siempre más o menos lo mismo, aunque el
//    chat sea muy largo.
//
// 2. MAX_TOKENS_RESPUESTA: maxOutputTokens corta la respuesta en 200 tokens
//    (aprox. 150 palabras). Va de la mano con el "máximo 3 frases" del mensaje de
//    sistema: el prompt le pide ser breve y este límite lo garantiza.
// ---------------------------------------------------------------------------
const MAX_MENSAJES_HISTORIAL = 6
const MAX_TOKENS_RESPUESTA = 200

// Los modelos Gemini 3 "piensan" antes de responder y esos tokens de razonamiento
// también cuentan dentro de maxOutputTokens. Con solo 200 tokens el razonamiento
// podría gastarse todo el límite y dejar la respuesta vacía, por eso pedimos el
// nivel mínimo. Solo los modelos "flash-lite" admiten MINIMAL en todas sus versiones;
// con otros modelos dejamos el nivel por defecto para no provocar un error.
function configuracionRazonamiento() {
  return MODELO.includes('flash-lite') ? { thinkingConfig: { thinkingLevel: 'MINIMAL' } } : {}
}

// Convierte un mensaje del historial de la app ({ rol: 'usuario' | 'ia', texto })
// al formato que pide Gemini ({ role: 'user' | 'model', parts: [{ text }] }).
function aFormatoGemini(mensaje) {
  return {
    role: mensaje.rol === 'usuario' ? 'user' : 'model',
    parts: [{ text: mensaje.texto }],
  }
}

/**
 * Envía la conversación a Gemini y devuelve el texto de la respuesta.
 * @param {Array<{rol: 'usuario' | 'ia', texto: string}>} historial
 *        Conversación completa; el último mensaje debe ser la pregunta del usuario.
 * @returns {Promise<string>} Respuesta de la IA.
 * Lanza un Error con un mensaje en español si algo falla (el componente lo atrapa con try/catch).
 */
export async function enviarMensajeIA(historial) {
  if (!API_KEY) {
    throw new Error('Falta la API key. Copia .env.example como .env y completa VITE_GEMINI_API_KEY.')
  }

  // Optimización de tokens: recortamos a los últimos 6 mensajes.
  let recientes = historial.slice(-MAX_MENSAJES_HISTORIAL)
  // Gemini exige que la conversación empiece con un mensaje del usuario;
  // si al recortar quedó primero una respuesta de la IA, la quitamos.
  if (recientes[0]?.rol === 'ia') {
    recientes = recientes.slice(1)
  }

  const cuerpo = {
    systemInstruction: { parts: [{ text: MENSAJE_SISTEMA }] },
    contents: recientes.map(aFormatoGemini),
    generationConfig: {
      maxOutputTokens: MAX_TOKENS_RESPUESTA,
      ...configuracionRazonamiento(),
    },
  }

  const respuesta = await fetch(`${URL_BASE}/${MODELO}:generateContent`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // La clave va en un encabezado y no en la URL, para que no quede en historiales ni logs.
      'x-goog-api-key': API_KEY,
    },
    body: JSON.stringify(cuerpo),
  })

  // fetch no lanza error con códigos 4xx/5xx, así que lo revisamos nosotros.
  if (!respuesta.ok) {
    if (respuesta.status === 429) {
      throw new Error('Se alcanzó el límite del plan gratuito de Gemini. Intenta de nuevo en un minuto.')
    }
    if (respuesta.status === 400 || respuesta.status === 403) {
      throw new Error('La API key o el modelo no son válidos. Revisa el archivo .env.')
    }
    throw new Error(`La IA no respondió correctamente (código ${respuesta.status}).`)
  }

  const datos = await respuesta.json()

  // El texto viene en candidates[0].content.parts[]; unimos todas las partes de texto.
  const partes = datos.candidates?.[0]?.content?.parts ?? []
  const texto = partes
    .map((parte) => parte.text ?? '')
    .join('')
    .trim()

  if (!texto) {
    throw new Error('La IA devolvió una respuesta vacía. Intenta reformular la pregunta.')
  }

  return texto
}
