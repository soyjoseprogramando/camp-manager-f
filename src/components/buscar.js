import { buscarCampistas } from '../services/storage.js'
import { calcularEdad } from '../utils/helpers.js'

function renderTarjetas(campistas, container) {
  if (campistas.length === 0) {
    container.innerHTML = `
      <div class="buscar-sin-resultados">
        <p>No se encontraron resultados</p>
        <p style="font-size: 0.9rem;">Intenta con otro nombre, apellido o número de identificación</p>
      </div>
    `
    return
  }

  container.innerHTML = `
    <div class="buscar-resultados">
      ${campistas.map(c => `
        <div class="buscar-card">
          <div class="buscar-card-header">
            <div class="buscar-card-nombre">${c.nombre} ${c.apellido}</div>
            <div class="buscar-card-edad">${calcularEdad(c.fecha_nacimiento)} años</div>
          </div>
          <div class="buscar-card-info">
            <div class="buscar-card-info-item">
              <span class="buscar-card-info-label">Tipo de sangre:</span>
              <span class="buscar-card-info-value">${c.tipo_sangre}</span>
            </div>
            <div class="buscar-card-info-item">
              <span class="buscar-card-info-label">Identificación:</span>
              <span class="buscar-card-info-value">${c.numero_identificacion}</span>
            </div>
            <div class="buscar-card-info-item">
              <span class="buscar-card-info-label">Acudiente:</span>
              <span class="buscar-card-info-value">${c.contacto_acudiente.nombre}</span>
            </div>
            <div class="buscar-card-info-item">
              <span class="buscar-card-info-label">Teléfono:</span>
              <span class="buscar-card-info-value">${c.contacto_acudiente.telefono}</span>
            </div>
            ${c.notas ? `
              <div class="buscar-card-info-item">
                <span class="buscar-card-info-label">Notas:</span>
                <span class="buscar-card-info-value">${c.notas}</span>
              </div>
            ` : ''}
          </div>
        </div>
      `).join('')}
    </div>
  `
}

export function renderBuscar(container) {
  container.innerHTML = `
    <div class="buscar-header">
      <h2 class="section-title">Buscar Campista</h2>
      <div class="buscar-input-wrapper">
        <svg class="buscar-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <input type="text" class="buscar-input" id="buscar-input" placeholder="Buscar por nombre, apellido o identificación...">
      </div>
    </div>
    <div id="buscar-resultados"></div>
  `

  const input = container.querySelector('#buscar-input')
  const resultadosContainer = container.querySelector('#buscar-resultados')

  input.addEventListener('input', (e) => {
    const termino = e.target.value.trim()
    if (termino.length === 0) {
      resultadosContainer.innerHTML = ''
      return
    }
    const campistas = buscarCampistas(termino)
    renderTarjetas(campistas, resultadosContainer)
  })

  // Focus en el input
  setTimeout(() => input.focus(), 100)
}
