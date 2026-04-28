import { obtenerTodosLosCampistas, obtenerAsistencia, guardarAsistencia } from '../services/storage.js'
import { calcularEdad, obtenerFechaHoy } from '../utils/helpers.js'
import { mostrarToast } from './modal.js'

let fechaSeleccionada = obtenerFechaHoy()
let asistenciaTemporal = {}

function renderResumen(campistas, asistencia) {
  const presentes = Object.values(asistencia).filter(v => v === 'presente').length
  const ausentes = Object.values(asistencia).filter(v => v === 'ausente').length
  const total = campistas.length

  return `
    <div class="asistencia-resumen">
      <div class="resumen-card presentes">
        <div class="numero">${presentes}</div>
        <div class="texto">Presentes</div>
      </div>
      <div class="resumen-card ausentes">
        <div class="numero">${ausentes}</div>
        <div class="texto">Ausentes</div>
      </div>
      <div class="resumen-card total">
        <div class="numero">${total}</div>
        <div class="texto">Total</div>
      </div>
    </div>
  `
}

function renderLista(campistas, asistencia, container) {
  if (campistas.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>No hay campistas registrados</p>
      </div>
    `
    return
  }

  container.innerHTML = `
    <div class="asistencia-lista">
      ${campistas.map(c => {
        const estado = asistencia[c.id] || 'ausente'
        return `
          <div class="asistencia-item" data-id="${c.id}">
            <div class="asistencia-item-info">
              <div class="asistencia-item-nombre">${c.nombre} ${c.apellido}</div>
              <div class="asistencia-item-edad">${calcularEdad(c.fecha_nacimiento)} años • ${c.tipo_sangre}</div>
            </div>
            <div class="toggle-wrapper">
              <label class="toggle-switch">
                <input type="checkbox" class="asistencia-toggle" data-id="${c.id}" ${estado === 'presente' ? 'checked' : ''}>
                <span class="toggle-slider"></span>
              </label>
              <span class="toggle-label ${estado}">${estado === 'presente' ? 'Presente' : 'Ausente'}</span>
            </div>
          </div>
        `
      }).join('')}
    </div>
  `

  // Event listeners para toggles
  container.querySelectorAll('.asistencia-toggle').forEach(toggle => {
    toggle.addEventListener('change', (e) => {
      const id = e.target.dataset.id
      const label = e.target.closest('.asistencia-item').querySelector('.toggle-label')
      if (e.target.checked) {
        asistenciaTemporal[id] = 'presente'
        label.textContent = 'Presente'
        label.className = 'toggle-label presente'
      } else {
        asistenciaTemporal[id] = 'ausente'
        label.textContent = 'Ausente'
        label.className = 'toggle-label ausente'
      }
      renderResumen(campistas, asistenciaTemporal, container.parentElement.querySelector('.asistencia-resumen'))
    })
  })
}

function cargarAsistenciaParaFecha(fecha) {
  const campistas = obtenerTodosLosCampistas()
  const asistenciaGuardada = obtenerAsistencia(fecha)

  // Si hay asistencia guardada, usarla; si no, inicializar todos como ausentes
  if (Object.keys(asistenciaGuardada).length > 0) {
    asistenciaTemporal = { ...asistenciaGuardada }
  } else {
    asistenciaTemporal = {}
    campistas.forEach(c => {
      asistenciaTemporal[c.id] = 'ausente'
    })
  }

  return asistenciaTemporal
}

export function renderAsistencia(container) {
  const campistas = obtenerTodosLosCampistas()
  asistenciaTemporal = cargarAsistenciaParaFecha(fechaSeleccionada)

  container.innerHTML = `
    <div class="asistencia-header">
      <h2 class="section-title">Asistencia</h2>
      <div class="asistencia-controls">
        <label for="fecha-asistencia">Fecha:</label>
        <input type="date" id="fecha-asistencia" value="${fechaSeleccionada}">
        <button class="btn btn-primary" id="btn-guardar-asistencia">Guardar Asistencia</button>
      </div>
    </div>
    ${renderResumen(campistas, asistenciaTemporal)}
    <div id="asistencia-lista"></div>
  `

  renderLista(campistas, asistenciaTemporal, container.querySelector('#asistencia-lista'))

  // Cambiar fecha
  document.getElementById('fecha-asistencia').addEventListener('change', (e) => {
    fechaSeleccionada = e.target.value
    asistenciaTemporal = cargarAsistenciaParaFecha(fechaSeleccionada)
    renderAsistencia(container)
  })

  // Guardar asistencia
  document.getElementById('btn-guardar-asistencia').addEventListener('click', () => {
    const exito = guardarAsistencia(fechaSeleccionada, asistenciaTemporal)
    if (exito) {
      mostrarToast('Asistencia guardada correctamente')
    } else {
      mostrarToast('Error al guardar asistencia', 'error')
    }
  })
}
