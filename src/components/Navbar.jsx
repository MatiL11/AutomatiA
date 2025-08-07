import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import AutomatiaLogo from '../assets/AutomatiaLogo.png'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  
  // Determinar si estamos en la página de inicio
  const isHomePage = location.pathname === '/'

  const navItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Soluciones', path: '/soluciones' },
    { name: 'Sobre Nosotros', path: '/nosotros' },
    { name: 'Planes', path: '/planes' },
    // { name: 'Recursos', path: '/recursos' }
  ]

  return (
    <nav className={`${
      isHomePage 
        ? 'absolute top-0 left-0 right-0 z-50' 
        : 'fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 backdrop-blur-md shadow-lg'
    } text-white px-6 py-6 transition-all duration-300`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="h-8 w-auto overflow-hidden flex items-center">
            <img 
              src={AutomatiaLogo} 
              alt="Automatia Logo" 
              className="h-32 w-auto"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`transition-colors duration-200 text-sm font-medium ${
                location.pathname === item.path
                  ? 'text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            to="/contacto"
            className="bg-primary/20 backdrop-blur-sm border border-primary/30 hover:bg-primary/30 hover:border-primary/20 text-white px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-200 shadow-sm"
          >
            Empezar Ahora
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-300 hover:text-white transition-colors duration-200"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 bg-slate-900/90 backdrop-blur-sm rounded-lg mx-4 px-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`block py-3 transition-colors duration-200 text-sm font-medium ${
                location.pathname === item.path
                  ? 'text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="mt-4 space-y-3">
            <Link
              to="/contacto"
              className="block bg-primary/20 backdrop-blur-sm border border-primary/30 hover:bg-primary/30 text-white px-6 py-2 rounded-lg font-medium text-sm text-center transition-all duration-200"
            >
              Empezar Ahora
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar