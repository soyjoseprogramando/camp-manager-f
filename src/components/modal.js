import { calcularEdad, validarCampista } from '../utils/helpers.js'
import { guardarCampista, eliminarCampista } from '../services/storage.js'
import { refreshCurrentSection } from './sidebar.js'

let campistaEditando = null

export function mostrarToast(mensaje, tipo = 'success') {
  const container = document.getElementById('toast-container')
  const toast = document.createElement('div')
  toast.className = `toast ${tipo}`
  toast.textContent = mensaje
  container.appendChild(toast)

  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse'
    setTimeout(() => toast.remove(), 300)
  }, 3000)
}

export function abrirModalAgregar() {
  campistaEditando = null
  const overlay = document.getElementById('modal-overlay')
  const container = document.getElementById('modal-container')

  container.innerHTML = `
    <h2 class="section-title">Agregar Campista</h2>
    <form id="campista-form">
      <div class="form-row">
        <div class="form-group">
          <label for="nombre">Nombre *</label>
          <input type="text" id="nombre" name="nombre" required>
        </div>
        <div class="form-group">
          <label for="apellido">Apellido *</label>
          <input type="text" id="apellido" name="apellido" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="fecha_nacimiento">Fecha de Nacimiento *</label>
          <input type="date" id="fecha_nacimiento" name="fecha_nacimiento" required>
        </div>
        <div class="form-group">
          <label for="tipo_sangre">Tipo de Sangre *</label>
          <select id="tipo_sangre" name="tipo_sangre" required>
            <option value="">Seleccionar...</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="numero_identificacion">Número de Identificación *</label>
        <input type="text" id="numero_identificacion" name="numero_identificacion" required>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="acudiente_nombre">Nombre del Acudiente *</label>
          <input type="text" id="acudiente_nombre" name="acudiente_nombre" required>
        </div>
        <div class="form-group">
          <label for="acudiente_telefono">Teléfono del Acudiente *</label>
          <input type="tel" id="acudiente_telefono" name="acudiente_telefono" required>
        </div>
      </div>
      <div class="form-group">
        <label for="notas">Notas</label>
        <textarea id="notas" name="notas" placeholder="Información adicional..."></textarea>
      </div>
      <div class="form-row">
        <button type="submit" class="btn btn-primary">Guardar Campista</button>
        <button type="button" class="btn btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('active'); document.getElementById('modal-container').classList.remove('active')">Cancelar</button>
      </div>
    </form>
  `

  overlay.classList.add('active')
  container.classList.add('active')

  document.getElementById('campista-form').addEventListener('submit', guardarCampistaHandler)
}

export function abrirModalEditar(campista) {
  campistaEditando = campista
  const overlay = document.getElementById('modal-overlay')
  const container = document.getElementById('modal-container')

  container.innerHTML = `
    <h2 class="section-title">Editar Campista</h2>
    <form id="campista-form">
      <div class="form-row">
        <div class="form-group">
          <label for="nombre">Nombre *</label>
          <input type="text" id="nombre" name="nombre" value="${campista.nombre}" required>
        </div>
        <div class="form-group">
          <label for="apellido">Apellido *</label>
          <input type="text" id="apellido" name="apellido" value="${campista.apellido}" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="fecha_nacimiento">Fecha de Nacimiento *</label>
          <input type="date" id="fecha_nacimiento" name="fecha_nacimiento" value="${campista.fecha_nacimiento}" required>
        </div>
        <div class="form-group">
          <label for="tipo_sangre">Tipo de Sangre *</label>
          <select id="tipo_sangre" name="tipo_sangre" required>
            <option value="">Seleccionar...</option>
            <option value="A+" ${campista.tipo_sangre === 'A+' ? 'selected' : ''}>A+</option>
            <option value="A-" ${campista.tipo_sangre === 'A-' ? 'selected' : ''}>A-</option>
            <option value="B+" ${campista.tipo_sangre === 'B+' ? 'selected' : ''}>B+</option>
            <option value="B-" ${campista.tipo_sangre === 'B-' ? 'selected' : ''}>B-</option>
            <option value="AB+" ${campista.tipo_sangre === 'AB+' ? 'selected' : ''}>AB+</option>
            <option value="AB-" ${campista.tipo_sangre === 'AB-' ? 'selected' : ''}>AB-</option>
            <option value="O+" ${campista.tipo_sangre === 'O+' ? 'selected' : ''}>O+</option>
            <option value="O-" ${campista.tipo_sangre === 'O-' ? 'selected' : ''}>O-</option>
          </select>
        </div>
      </div>
      <div class="form-group">
        <label for="numero_identificacion">Número de Identificación *</label>
        <input type="text" id="numero_identificacion" name="numero_identificacion" value="${campista.numero_identificacion}" required>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="acudiente_nombre">Nombre del Acudiente *</label>
          <input type="text" id="acudiente_nombre" name="acudiente_nombre" value="${campista.contacto_acudiente.nombre}" required>
        </div>
        <div class="form-group">
          <label for="acudiente_telefono">Teléfono del Acudiente *</label>
          <input type="tel" id="acudiente_telefono" name="acudiente_telefono" value="${campista.contacto_acudiente.telefono}" required>
        </div>
      </div>
      <div class="form-group">
        <label for="notas">Notas</label>
        <textarea id="notas" name="notas" placeholder="Información adicional...">${campista.notas || ''}</textarea>
      </div>
      <div class="form-row">
        <button type="submit" class="btn btn-primary">Actualizar Campista</button>
        <button type="button" class="btn btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('active'); document.getElementById('modal-container').classList.remove('active')">Cancelar</button>
      </div>
    </form>
  `

  overlay.classList.add('active')
  container.classList.add('active')

  document.getElementById('campista-form').addEventListener('submit', guardarCampistaHandler)
}

function guardarCampistaHandler(e) {
  e.preventDefault()
  const form = e.target
  const formData = new FormData(form)

  const campista = {
    id: campistaEditando?.id || Date.now().toString(36) + Math.random().toString(36).substr(2, 9),
    nombre: formData.get('nombre').trim(),
    apellido: formData.get('apellido').trim(),
    fecha_nacimiento: formData.get('fecha_nacimiento'),
    tipo_sangre: formData.get('tipo_sangre'),
    numero_identificacion: formData.get('numero_identificacion').trim(),
    contacto_acudiente: {
      nombre: formData.get('acudiente_nombre').trim(),
      telefono: formData.get('acudiente_telefono').trim()
    },
    notas: formData.get('notas').trim(),
    fecha_registro: campistaEditando?.fecha_registro || new Date().toISOString()
  }

  const errores = validarCampista(campista)
  if (errores.length > 0) {
    mostrarToast(errores[0], 'error')
    return
  }

  const exito = guardarCampista(campista)
  if (exito) {
    mostrarToast(campistaEditando ? 'Campista actualizado' : 'Campista agregado')
    cerrarModal()
    refreshCurrentSection()
  } else {
    mostrarToast('Error al guardar', 'error')
  }
}

export function cerrarModal() {
  document.getElementById('modal-overlay').classList.remove('active')
  document.getElementById('modal-container').classList.remove('active')
}

export function confirmarEliminar(id, callback) {
  const overlay = document.getElementById('modal-overlay')
  const container = document.getElementById('modal-container')

  container.innerHTML = `
    <h2 class="section-title">Confirmar Eliminación</h2>
    <p style="margin-bottom: 1.5rem; color: var(--text-muted);">
      ¿Estás seguro de que deseas eliminar este campista? Esta acción no se puede deshacer.
    </p>
    <div class="form-row">
      <button id="confirmar-eliminar" class="btn btn-danger">Eliminar</button>
      <button id="cancelar-eliminar" class="btn btn-secondary">Cancelar</button>
    </div>
  `

  overlay.classList.add('active')
  container.classList.add('active')

  document.getElementById('confirmar-eliminar').addEventListener('click', () => {
    const exito = eliminarCampista(id)
    if (exito) {
      mostrarToast('Campista eliminado')
      cerrarModal()
      refreshCurrentSection()
    } else {
      mostrarToast('Error al eliminar', 'error')
    }
  })

  document.getElementById('cancelar-eliminar').addEventListener('click', cerrarModal)
}
