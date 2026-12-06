// ContactForm.jsx
// Formulario de contacto: nombre, apellidos, correo, teléfono y descripción del proyecto.
// Valida cada campo, muestra el error debajo de él y, si todo es válido,
// muestra un mensaje de confirmación y limpia el formulario.

import { useState } from 'react'

// ---------------------------------------------------------------------------
// Expresiones regulares
// ---------------------------------------------------------------------------

// Solo letras, incluidas vocales con tilde, ü y ñ (mayúsculas y minúsculas),
// y espacios para nombres compuestos como "María José".
//   ^ y $          → la regla aplica al texto completo, de principio a fin.
//   [ ... ]+       → uno o más caracteres de la lista.
//   a-zA-Z         → letras sin tilde.
//   áéíóúÁÉÍÓÚüÜñÑ → letras con tilde, diéresis y la ñ.
//   \s             → espacios.
const REGEX_SOLO_LETRAS = /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/

// Correo con la forma usuario@dominio.extension (ej. ana.perez@correo.com).
//   [^\s@]+   → una o más letras que no sean espacio ni @ (el usuario).
//   @         → la arroba obligatoria.
//   [^\s@]+   → el dominio (ej. "correo").
//   \.        → un punto literal (escapado, porque "." solo significa "cualquier carácter").
//   [^\s@]{2,}→ la extensión con al menos 2 caracteres (ej. "com", "co").
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Solo dígitos del 0 al 9, uno o más (sin letras, espacios ni símbolos).
const REGEX_SOLO_NUMEROS = /^[0-9]+$/

// Cualquier carácter que NO sea un dígito; se usa para borrar letras mientras se escribe.
//   [^0-9] → todo lo que no esté entre 0 y 9.
//   g      → "global": reemplaza todas las coincidencias, no solo la primera.
const REGEX_NO_NUMEROS = /[^0-9]/g

// Largo máximo permitido para nombre y apellidos.
const MAX_LETRAS = 20

// Estado inicial: todos los campos vacíos. Se reutiliza para limpiar el formulario.
const CAMPOS_VACIOS = {
  nombre: '',
  apellidos: '',
  correo: '',
  telefono: '',
  descripcion: '',
}

// ---------------------------------------------------------------------------
// Validaciones: cada función recibe los valores y devuelve un objeto con los errores.
// Si un campo no aparece en el objeto, es porque es válido.
// ---------------------------------------------------------------------------

// Regla común para nombre y apellidos.
// "plural" ajusta la gramática del mensaje ("El nombre es..." / "Los apellidos son...").
function validarSoloLetras(valor, etiqueta, plural = false) {
  const limpio = valor.trim()
  // Obligatorio: no puede quedar vacío (ni con solo espacios).
  if (!limpio) return `${etiqueta} ${plural ? 'son obligatorios' : 'es obligatorio'}.`
  // Solo letras: rechaza números y símbolos usando REGEX_SOLO_LETRAS.
  if (!REGEX_SOLO_LETRAS.test(limpio)) return `${etiqueta} solo ${plural ? 'pueden' : 'puede'} tener letras.`
  // Máximo 20 caracteres (el input también lo limita con maxLength).
  if (limpio.length > MAX_LETRAS) return `${etiqueta} ${plural ? 'admiten' : 'admite'} máximo ${MAX_LETRAS} caracteres.`
  return ''
}

function validar(valores) {
  const errores = {}

  // Nombre: obligatorio, solo letras y máximo 20 caracteres.
  const errorNombre = validarSoloLetras(valores.nombre, 'El nombre')
  if (errorNombre) errores.nombre = errorNombre

  // Apellidos: misma regla que el nombre.
  const errorApellidos = validarSoloLetras(valores.apellidos, 'Los apellidos', true)
  if (errorApellidos) errores.apellidos = errorApellidos

  // Correo: obligatorio y con formato válido según REGEX_CORREO.
  const correo = valores.correo.trim()
  if (!correo) {
    errores.correo = 'El correo es obligatorio.'
  } else if (!REGEX_CORREO.test(correo)) {
    errores.correo = 'Escribe un correo válido, por ejemplo nombre@correo.com.'
  }

  // Teléfono: obligatorio y solo números. Aunque mientras se escribe ya se bloquean
  // las letras, lo volvemos a revisar al enviar por si el valor llegó de otra forma.
  if (!valores.telefono) {
    errores.telefono = 'El teléfono es obligatorio.'
  } else if (!REGEX_SOLO_NUMEROS.test(valores.telefono)) {
    errores.telefono = 'El teléfono solo puede tener números.'
  }

  // Descripción: obligatoria (no cuenta si solo tiene espacios).
  if (!valores.descripcion.trim()) {
    errores.descripcion = 'Cuéntanos de qué trata tu proyecto.'
  }

  return errores
}

export default function ContactForm() {
  const [valores, setValores] = useState(CAMPOS_VACIOS)
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  // Un solo manejador para todos los campos: usa el atributo "name" del input.
  function manejarCambio(evento) {
    const { name } = evento.target
    let { value } = evento.target

    // Teléfono: bloquea las letras mientras se escribe, borrando todo lo que no sea dígito.
    if (name === 'telefono') {
      value = value.replace(REGEX_NO_NUMEROS, '')
    }

    setValores((anteriores) => ({ ...anteriores, [name]: value }))
    // Al corregir un campo quitamos su error y ocultamos la confirmación anterior.
    setErrores((anteriores) => ({ ...anteriores, [name]: '' }))
    setEnviado(false)
  }

  function manejarSubmit(evento) {
    // Evita que el navegador recargue la página al enviar el formulario.
    evento.preventDefault()

    const nuevosErrores = validar(valores)
    setErrores(nuevosErrores)

    // Si no hay ningún error, el formulario es válido.
    if (Object.keys(nuevosErrores).length === 0) {
      setEnviado(true)
      setValores(CAMPOS_VACIOS) // limpia el formulario
    }
  }

  // Dibuja el mensaje de error de un campo (solo si existe).
  function mostrarError(campo) {
    return errores[campo] ? (
      <p id={`error-${campo}`} className="formulario__error">
        {errores[campo]}
      </p>
    ) : null
  }

  // Atributos de accesibilidad: marca el campo como inválido y lo enlaza con su error.
  function propsAccesibles(campo) {
    return {
      'aria-invalid': Boolean(errores[campo]),
      'aria-describedby': errores[campo] ? `error-${campo}` : undefined,
    }
  }

  return (
    // noValidate: desactiva los mensajes del navegador para usar nuestras validaciones.
    <form className="formulario" onSubmit={manejarSubmit} noValidate>
      <div className="formulario__fila">
        <div className="formulario__campo">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            autoComplete="given-name"
            maxLength={MAX_LETRAS}
            value={valores.nombre}
            onChange={manejarCambio}
            {...propsAccesibles('nombre')}
          />
          {mostrarError('nombre')}
        </div>

        <div className="formulario__campo">
          <label htmlFor="apellidos">Apellidos</label>
          <input
            id="apellidos"
            name="apellidos"
            type="text"
            autoComplete="family-name"
            maxLength={MAX_LETRAS}
            value={valores.apellidos}
            onChange={manejarCambio}
            {...propsAccesibles('apellidos')}
          />
          {mostrarError('apellidos')}
        </div>
      </div>

      <div className="formulario__fila">
        <div className="formulario__campo">
          <label htmlFor="correo">Correo</label>
          <input
            id="correo"
            name="correo"
            type="email"
            autoComplete="email"
            value={valores.correo}
            onChange={manejarCambio}
            {...propsAccesibles('correo')}
          />
          {mostrarError('correo')}
        </div>

        <div className="formulario__campo">
          <label htmlFor="telefono">Teléfono</label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={valores.telefono}
            onChange={manejarCambio}
            {...propsAccesibles('telefono')}
          />
          {mostrarError('telefono')}
        </div>
      </div>

      <div className="formulario__campo">
        <label htmlFor="descripcion">Descripción del proyecto</label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows={5}
          value={valores.descripcion}
          onChange={manejarCambio}
          {...propsAccesibles('descripcion')}
        />
        {mostrarError('descripcion')}
      </div>

      <button type="submit" className="boton boton--primario">
        Enviar información
      </button>

      {enviado && (
        <p className="formulario__confirmacion" role="status">
          ¡Gracias! Recibimos tu información y te contactaremos pronto.
        </p>
      )}
    </form>
  )
}
