import { obtenerTodosLosCampistas } from '../services/storage.js'
import { calcularEdad } from '../utils/helpers.js'
import { abrirModalAgregar } from './modal.js'
import { abrirModalDetalle } from './detailModal.js'

function renderTabla(campistas, container) {
  if (campistas.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <p>No hay campistas registrados</p>
        <button class="btn btn-primary" onclick="document.dispatchEvent(new CustomEvent('abrir-modal-agregar'))">
          Agregar el primero
        </button>
      </div>
    `
    return
  }

  container.innerHTML = `
    <div class="campistas-table">
      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Tipo Sangre</th>
            <th>ID</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${campistas.map(c => `
            <tr data-id="${c.id}">
              <td>${c.nombre} ${c.apellido}</td>
              <td>${calcularEdad(c.fecha_nacimiento)} años</td>
              <td>${c.tipo_sangre}</td>
              <td><code>${c.numero_identificacion}</code></td>
              <td class="actions-cell">
                <button class="btn btn-sm btn-primary ver-detalle-btn" data-id="${c.id}">Ver detalle</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    <div class="campistas-cards">
      ${campistas.map(c => `
        <div class="campista-card" data-id="${c.id}">
          <div class="campista-card-header">
            <h3>${c.nombre} ${c.apellido}</h3>
            <span class="edad-badge">${calcularEdad(c.fecha_nacimiento)} años</span>
          </div>
          <div class="campista-card-info">
            <div class="campista-card-info-item">
              <span class="label">Tipo de sangre:</span>
              <span class="value">${c.tipo_sangre}</span>
            </div>
            <div class="campista-card-info-item">
              <span class="label">Identificación:</span>
              <span class="value">${c.numero_identificacion}</span>
            </div>
            <div class="campista-card-info-item">
              <span class="label">Acudiente:</span>
              <span class="value">${c.contacto_acudiente.nombre}</span>
            </div>
          </div>
          <div class="campista-card-actions">
            <button class="btn btn-sm btn-primary ver-detalle-btn" data-id="${c.id}">Ver detalle</button>
          </div>
        </div>
      `).join('')}
    </div>
  `

  // Event listeners para ver detalle
  container.querySelectorAll('.ver-detalle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const campista = campistas.find(c => c.id === btn.dataset.id)
      abrirModalDetalle(campista)
    })
  })
}

export function renderCampistas(container) {
  const campistas = obtenerTodosLosCampistas()

  container.innerHTML = `
    <div class="campistas-header">
      <h2 class="section-title">Campistas</h2>
      <button class="btn btn-primary" id="btn-agregar">+ Agregar Campista</button>
    </div>
    <div id="campistas-list"></div>
  `

  renderTabla(campistas, container.querySelector('#campistas-list'))

  document.getElementById('btn-agregar').addEventListener('click', abrirModalAgregar)

  // Global event for modal from empty state
  document.addEventListener('abrir-modal-agregar', abrirModalAgregar, { once: true })
}
