import { renderCampistas } from './campistas.js'
import { renderAsistencia } from './asistencia.js'
import { renderBuscar } from './buscar.js'

let seccionActual = 'campistas'

const navItems = [
  { id: 'campistas', label: 'Campistas', icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>' },
  { id: 'asistencia', label: 'Asistencia', icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>' },
  { id: 'buscar', label: 'Buscar', icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>' }
]

function getThemeIcon(isDark) {
  if (isDark) {
    return '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />'
  }
  return '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />'
}

function renderNavItems() {
  return navItems.map(item => `
    <a class="nav-item ${item.id === seccionActual ? 'active' : ''}" data-section="${item.id}">
      <svg class="nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        ${item.icon}
      </svg>
      <span>${item.label}</span>
    </a>
  `).join('')
}

export function renderSidebar() {
  const isDark = document.documentElement.classList.contains('dark')
  return `
    <div class="sidebar-header">
      <h2>🏕️ CampManager</h2>
      <button class="theme-toggle" id="theme-toggle" aria-label="Cambiar tema" title="Cambiar tema">
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          ${getThemeIcon(isDark)}
        </svg>
      </button>
    </div>
    <nav class="sidebar-nav">
      ${renderNavItems()}
    </nav>
    <div class="sidebar-footer">
      © 2026 CampManager
    </div>
  `
}

function cambiarSeccion(seccion) {
  seccionActual = seccion
  const contentArea = document.getElementById('content-area')

  // Actualizar sidebar activo
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.section === seccion)
  })

  // Renderizar sección
  switch (seccion) {
    case 'campistas':
      renderCampistas(contentArea)
      break
    case 'asistencia':
      renderAsistencia(contentArea)
      break
    case 'buscar':
      renderBuscar(contentArea)
      break
  }
}

export function initSidebar() {
  const sidebar = document.getElementById('sidebar')
  sidebar.innerHTML = renderSidebar()

  // Toggle de tema
  const themeToggle = document.getElementById('theme-toggle')
  themeToggle.addEventListener('click', () => {
    const html = document.documentElement
    const isDark = html.classList.toggle('dark')
    localStorage.setItem('theme', isDark ? 'dark' : 'light')
    themeToggle.innerHTML = `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">${getThemeIcon(isDark)}</svg>`
  })

  // Click en navegación
  sidebar.addEventListener('click', (e) => {
    const navItem = e.target.closest('.nav-item')
    if (navItem) {
      cambiarSeccion(navItem.dataset.section)
      // Cerrar sidebar en móvil
      if (window.innerWidth < 768) {
        sidebar.classList.remove('active')
      }
    }
  })

  // Menú hamburguesa
  const menuToggle = document.getElementById('menu-toggle')
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active')
  })

  // Cerrar sidebar al hacer click fuera en móvil
  document.addEventListener('click', (e) => {
    if (window.innerWidth < 768 &&
        sidebar.classList.contains('active') &&
        !sidebar.contains(e.target) &&
        !e.target.closest('#menu-toggle')) {
      sidebar.classList.remove('active')
    }
  })

  // Renderizar sección inicial
  cambiarSeccion('campistas')
}

export function refreshCurrentSection() {
  const contentArea = document.getElementById('content-area')
  switch (seccionActual) {
    case 'campistas':
      renderCampistas(contentArea)
      break
    case 'asistencia':
      renderAsistencia(contentArea)
      break
    case 'buscar':
      renderBuscar(contentArea)
      break
  }
}
