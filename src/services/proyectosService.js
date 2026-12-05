// proyectosService.js
// Simula una API que entrega la lista de proyectos.
// Devuelve una Promesa que se cumple después de 500 ms, como si los datos vinieran de un servidor.
// Si más adelante hay una API real, solo cambia esta función (por un fetch) y la página sigue igual.

import proyectos from '../data/proyectos.js'

// Tiempo de espera simulado, en milisegundos.
const RETARDO_MS = 500

export function obtenerProyectos() {
  // new Promise recibe una función con "resolve": al llamarla, la Promesa entrega los datos.
  return new Promise((resolve) => {
    // setTimeout espera 500 ms antes de entregar los datos, para imitar la demora de la red.
    setTimeout(() => {
      resolve(proyectos)
    }, RETARDO_MS)
  })
}
