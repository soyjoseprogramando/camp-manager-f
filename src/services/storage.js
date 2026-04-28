const KEY_CAMPISTAS = 'campistas'
const KEY_ASISTENCIA = 'asistencia'

function get(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  } catch (e) {
    console.error('Error leyendo localStorage:', e)
    return null
  }
}

function set(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (e) {
    console.error('Error guardando en localStorage:', e)
    return false
  }
}

export function obtenerTodosLosCampistas() {
  return get(KEY_CAMPISTAS) || []
}

export function guardarCampista(campista) {
  const campistas = obtenerTodosLosCampistas()
  const index = campistas.findIndex(c => c.id === campista.id)
  if (index >= 0) {
    campistas[index] = campista
  } else {
    campistas.push(campista)
  }
  return set(KEY_CAMPISTAS, campistas)
}

export function eliminarCampista(id) {
  const campistas = obtenerTodosLosCampistas()
  const filtrados = campistas.filter(c => c.id !== id)
  return set(KEY_CAMPISTAS, filtrados)
}

export function obtenerCampistaPorId(id) {
  const campistas = obtenerTodosLosCampistas()
  return campistas.find(c => c.id === id)
}

export function obtenerAsistencia(fecha) {
  const asistencia = get(KEY_ASISTENCIA) || {}
  return asistencia[fecha] || {}
}

export function guardarAsistencia(fecha, registros) {
  const asistencia = get(KEY_ASISTENCIA) || {}
  asistencia[fecha] = registros
  return set(KEY_ASISTENCIA, asistencia)
}

export function buscarCampistas(term) {
  const campistas = obtenerTodosLosCampistas()
  const termLower = term.toLowerCase()
  return campistas.filter(c =>
    c.nombre.toLowerCase().includes(termLower) ||
    c.apellido.toLowerCase().includes(termLower) ||
    c.numero_identificacion.toLowerCase().includes(termLower)
  )
}
