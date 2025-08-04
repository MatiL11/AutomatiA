import Home from '../pages/Home'
import Services from '../pages/Services'
import About from '../pages/About'
import Contact from '../pages/Contact'

export const routes = [
  {
    path: '/',
    element: Home,
    name: 'Inicio',
    showInNav: true
  },
  {
    path: '/servicios',
    element: Services,
    name: 'Servicios',
    showInNav: true
  },
  {
    path: '/nosotros',
    element: About,
    name: 'Nosotros',
    showInNav: true
  },
  {
    path: '/contacto',
    element: Contact,
    name: 'Contacto',
    showInNav: true
  }
]