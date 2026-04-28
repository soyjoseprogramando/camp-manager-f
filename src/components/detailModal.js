import { calcularEdad, formatearFecha } from '../utils/helpers.js'
import { abrirModalEditar, confirmarEliminar, cerrarModal } from './modal.js'
import { refreshCurrentSection } from './sidebar.js'

export function abrirModalDetalle(campista) {
  const overlay = document.getElementById('modal-overlay')
  const container = document.getElementById('modal-container')
  const edad = calcularEdad(campista.fecha_nacimiento)

  container.innerHTML = `
    <div class="detail-modal-header">
      <h2 class="section-title" style="margin-bottom: 0.5rem;">${campista.nombre} ${campista.apellido}</h2>
      <span class="edad-badge detail">${edad} años</span>
    </div>

    <div class="detail-modal-body">
      <div class="detail-section">
        <h3 class="detail-section-title">Información Personal</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">Número de Identificación</span>
            <span class="detail-value">${campista.numero_identificacion}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Tipo de Sangre</span>
            <span class="detail-value blood-type">${campista.tipo_sangre}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Fecha de Nacimiento</span>
            <span class="detail-value">${formatearFecha(campista.fecha_nacimiento)}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Edad</span>
            <span class="detail-value">${edad} años</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-section-title">Contacto del Acudiente</h3>
        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label">Nombre del Acudiente</span>
            <span class="detail-value">${campista.contacto_acudiente.nombre}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Teléfono</span>
            <span class="detail-value">${campista.contacto_acudiente.telefono}</span>
          </div>
        </div>
      </div>

      ${campista.notas ? `
        <div class="detail-section">
          <h3 class="detail-section-title">Notas</h3>
          <div class="detail-notas">
            ${campista.notas}
          </div>
        </div>
      ` : ''}

      <div class="detail-section">
        <h3 class="detail-section-title">Registro</h3>
        <div class="detail-item">
          <span class="detail-label">Fecha de Registro</span>
          <span class="detail-value">${formatearFecha(campista.fecha_registro)}</span>
        </div>
      </div>
    </div>

    <div class="detail-modal-actions">
      <button id="btn-editar-desde-detalle" class="btn btn-primary">
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
        </svg>
        Editar
      </button>
      <button id="btn-eliminar-desde-detalle" class="btn btn-danger">
        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
        Eliminar
      </button>
      <button id="btn-cerrar-detalle" class="btn btn-secondary">
        Cerrar
      </button>
    </div>
  `

  overlay.classList.add('active')
  container.classList.add('active')

  // Event listeners
  document.getElementById('btn-cerrar-detalle').addEventListener('click', cerrarModal)

  document.getElementById('btn-editar-desde-detalle').addEventListener('click', () => {
    cerrarModal()
    setTimeout(() => abrirModalEditar(campista), 150)
  })

  document.getElementById('btn-eliminar-desde-detalle').addEventListener('click', () => {
    confirmarEliminar(campista.id)
  })
}
