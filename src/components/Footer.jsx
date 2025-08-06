import { Link } from 'react-router-dom'
import AutomatiaLogo from '../assets/AutomatiaLogo.png'

const Footer = () => {
  // Función para hacer scroll hacia arriba al hacer click en un link
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white overflow-hidden">
      {/* Blue light effects - similar to Hero */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/4 w-[600px] h-[400px] bg-blue-500 opacity-15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-1/4 w-[300px] h-[300px] bg-blue-400 opacity-10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-10 left-1/4 w-[250px] h-[250px] bg-primary opacity-20 rounded-full blur-xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            {/* Logo con la misma técnica del Navbar */}
            <Link to="/" onClick={scrollToTop} className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-auto overflow-hidden flex items-center">
                <img 
                  src={AutomatiaLogo} 
                  alt="Automatia Logo" 
                  className="h-32 w-auto"
                />
              </div>
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Transformamos tu negocio con inteligencia artificial. Automatizá procesos, 
              optimizá recursos y escalá sin límites.
            </p>
            <div className="flex gap-4">
              <Link 
                to="/contacto" 
                onClick={scrollToTop}
                className="bg-primary/20 backdrop-blur-sm border border-primary/30 hover:bg-primary/30 hover:border-primary/20 text-white px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg"
              >
                Comenzar ahora
              </Link>
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Servicios</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link to="/agentes-email" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Agentes de Email
                </Link>
              </li>
              <li>
                <Link to="/agentes-instagram" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Agentes de Instagram
                </Link>
              </li>
              <li>
                <Link to="/agentes-whatsapp" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Agentes de WhatsApp
                </Link>
              </li>
              <li>
                <Link to="/automatizacion-personalizada" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Automatización Personalizada
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Company */}
          <div>
            <h4 className="text-lg font-bold mb-4">Empresa</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link to="/soluciones" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Soluciones
                </Link>
              </li>
              <li>
                <Link to="/nosotros" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Sobre Nosotros
                </Link>
              </li>
              <li>
                <Link to="/planes" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Planes
                </Link>
              </li>
              <li>
                <Link to="/contacto" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Social Media & Contact */}
        <div className="border-t border-gray-700/50 pt-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-gray-300">
                <span className="font-semibold">Email:</span> contacto@automatia.com
              </div>
              <div className="text-gray-300">
                <span className="font-semibold">Teléfono:</span> +54 11 1234-5678
              </div>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex gap-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center hover:bg-white/20 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.244c-.875.807-2.026 1.297-3.323 1.297zm7.83-9.608c-.807 0-1.418-.611-1.418-1.418s.611-1.418 1.418-1.418 1.418.611 1.418 1.418-.611 1.418-1.418 1.418zM12.017 7.729c-2.604 0-4.718 2.114-4.718 4.718s2.114 4.718 4.718 4.718 4.718-2.114 4.718-4.718-2.114-4.718-4.718-4.718z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-700/50 pt-6 text-center text-gray-400 text-sm">
          <p>&copy; 2024 AutomatiA. Todos los derechos reservados.</p>
          <div className="flex justify-center gap-6 mt-2">
            <Link to="/privacidad" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
              Política de Privacidad
            </Link>
            <Link to="/terminos" onClick={scrollToTop} className="hover:text-white transition-colors duration-200">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer