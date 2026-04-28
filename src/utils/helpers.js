export function generarId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9)
}

export function calcularEdad(fechaNacimiento) {
  if (!fechaNacimiento) return 0
  const hoy = new Date()
  const nacimiento = new Date(fechaNacimiento)
  let edad = hoy.getFullYear() - nacimiento.getFullYear()
  const mes = hoy.getMonth() - nacimiento.getMonth()
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--
  }
  return edad
}

export function formatearFecha(fecha) {
  if (!fecha) return ''
  return new Date(fecha).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function formatearFechaInput(fecha) {
  if (!fecha) return ''
  const d = new Date(fecha)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function obtenerFechaHoy() {
  return formatearFechaInput(new Date())
}

export function validarCampista(campos) {
  const errores = []
  if (!campos.nombre?.trim()) errores.push('Nombre es requerido')
  if (!campos.apellido?.trim()) errores.push('Apellido es requerido')
  if (!campos.fecha_nacimiento) errores.push('Fecha de nacimiento es requerida')
  if (!campos.tipo_sangre) errores.push('Tipo de sangre es requerido')
  if (!campos.numero_identificacion?.trim()) errores.push('Número de identificación es requerido')
  if (!campos.contacto_acudiente?.nombre?.trim()) errores.push('Nombre del acudiente es requerido')
  if (!campos.contacto_acudiente?.telefono?.trim()) errores.push('Teléfono del acudiente es requerido')
  return errores
}
