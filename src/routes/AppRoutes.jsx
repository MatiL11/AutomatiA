import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import TermsOfService from '../pages/TermsOfService'
import PrivacyPolicy from '../pages/PrivacyPolicity'
import Solutions from '../pages/Solutions'  
import Plans from '../pages/Plans'
import About from '../pages/About'
import Resources from '../pages/Resources'
import Contact from '../pages/Contact'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/terminos" element={<TermsOfService />} />
      <Route path="/privacidad" element={<PrivacyPolicy />} />
      <Route path="/soluciones" element={<Solutions />} />
      <Route path="/nosotros" element={<About />} />
      <Route path="/planes" element={<Plans />} />
      <Route path="/recursos" element={<Resources />} />
      <Route path="/contacto" element={<Contact />} />
      {/* <Route path="/servicios" element={<Services />} />
      <Route path="/nosotros" element={<About />} />
      <Route path="/contacto" element={<Contact />} /> */}
      {/* Ruta para páginas no encontradas */}
      <Route path="*" element={<div className="text-center py-20"><h1 className="text-4xl font-bold text-gray-800">404 - Página no encontrada</h1></div>} />
    </Routes>
  )
}

export default AppRoutes