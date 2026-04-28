import { initSidebar } from './components/sidebar.js'
import { obtenerTodosLosCampistas, guardarCampista } from './services/storage.js'

function inicializarTema() {
  const html = document.documentElement
  const temaGuardado = localStorage.getItem('theme')

  if (temaGuardado) {
    // Usar preferencia guardada
    if (temaGuardado === 'dark') {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  } else {
    // Respetar preferencia del sistema
    const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (prefiereOscuro) {
      html.classList.add('dark')
    }
  }
}

function inicializarDatosPrueba() {
  const campistas = obtenerTodosLosCampistas()
  if (campistas.length === 0) {
    const datosPrueba = [
      {
        id: 'camp1',
        nombre: 'Juan',
        apellido: 'Pérez',
        fecha_nacimiento: '2010-05-15',
        tipo_sangre: 'O+',
        numero_identificacion: '12345678',
        contacto_acudiente: { nombre: 'María Pérez', telefono: '555-1234' },
        notas: 'Alergico a la penicilina',
        fecha_registro: new Date().toISOString()
      },
      {
        id: 'camp2',
        nombre: 'Ana',
        apellido: 'García',
        fecha_nacimiento: '2011-08-22',
        tipo_sangre: 'A+',
        numero_identificacion: '87654321',
        contacto_acudiente: { nombre: 'Carlos García', telefono: '555-5678' },
        notas: '',
        fecha_registro: new Date().toISOString()
      },
      {
        id: 'camp3',
        nombre: 'Luis',
        apellido: 'Martínez',
        fecha_nacimiento: '2009-12-03',
        tipo_sangre: 'B-',
        numero_identificacion: '11223344',
        contacto_acudiente: { nombre: 'Rosa Martínez', telefono: '555-9012' },
        notas: 'Necesita inhalador para asma',
        fecha_registro: new Date().toISOString()
      }
    ]

    datosPrueba.forEach(c => guardarCampista(c))
  }
}

function init() {
  inicializarTema()
  inicializarDatosPrueba()
  initSidebar()
}

document.addEventListener('DOMContentLoaded', init)
