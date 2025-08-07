import { motion } from 'framer-motion'
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon
} from '@heroicons/react/24/outline'

const Contact = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      title: "Email",
      info: "hola@automatia.com",
      description: "Respuesta en menos de 24 horas"
    },
    {
      icon: PhoneIcon,
      title: "Teléfono",
      info: "+1 (555) 123-4567",
      description: "Lunes a Viernes 9:00 - 18:00"
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: "WhatsApp",
      info: "+52 55 1234 5678",
      description: "Respuesta inmediata"
    }
  ]

  return (
    <div className="min-h-screen bg-[#FAFBFD] pt-30 pb-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="space-y-16"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-loose">
              Hablemos sobre tu
              <span className="block pb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#1B3788] to-blue-600">
                proyecto
              </span>
            </h1>
            <p className="text-xl md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Estamos aquí para ayudarte a automatizar tu negocio y llevarlo al siguiente nivel
            </p>
          </motion.div>

          {/* Contact Section */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div variants={fadeInUp} className="relative">
              <div className="bg-white rounded-2xl shadow-lg p-8 relative overflow-hidden">
                {/* Light effects */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/30 rounded-full blur-3xl opacity-20"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl opacity-30"></div>
                
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Envíanos un mensaje</h2>
                  
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Empresa</label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                          placeholder="Nombre de tu empresa"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                        placeholder="tu@email.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Teléfono</label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                        placeholder="+52 55 1234 5678"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Tipo de proyecto</label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200">
                        <option>Selecciona una opción</option>
                        <option>Automatización de emails</option>
                        <option>Chatbot para WhatsApp</option>
                        <option>Automatización de contenido</option>
                        <option>Sistema de llamadas</option>
                        <option>Procesamiento de documentos</option>
                        <option>Proyecto personalizado</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Mensaje</label>
                      <textarea 
                        rows="4" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 resize-none"
                        placeholder="Cuéntanos sobre tu proyecto y cómo podemos ayudarte..."
                      ></textarea>
                    </div>
                    
                    <button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                    >
                      <PaperAirplaneIcon className="w-5 h-5" />
                      <span>Enviar mensaje</span>
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={fadeInUp} className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Información de contacto</h2>
                <p className="text-gray-600 mb-8">
                  Estamos disponibles para responder tus preguntas y ayudarte a encontrar la mejor solución para tu negocio.
                </p>
              </div>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => {
                  const IconComponent = item.icon
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-r from-[#1B3788] to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                        <p className="text-primary font-medium mb-1">{item.info}</p>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
              
              {/* Hours */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl p-6 text-white relative overflow-hidden"
              >
                {/* Light effects */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[300px] h-[200px] bg-blue-500 opacity-20 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 right-0 w-[150px] h-[150px] bg-primary opacity-25 rounded-full blur-xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-4">
                    <ClockIcon className="w-6 h-6" />
                    <h3 className="text-lg font-semibold">Horarios de atención</h3>
                  </div>
                  <div className="space-y-2 text-white/90">
                    <p><span className="font-medium">Lunes - Viernes:</span> 9:00 AM - 6:00 PM</p>
                    <p><span className="font-medium">Sábados:</span> 10:00 AM - 2:00 PM</p>
                    <p><span className="font-medium">Domingos:</span> Cerrado</p>
                  </div>
                  <p className="text-sm text-white/70 mt-4">
                    *Respuesta por WhatsApp disponible 24/7
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* FAQ Section */}
          <motion.div variants={fadeInUp} className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Preguntas frecuentes</h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3">¿Cuánto tiempo toma implementar una solución?</h3>
                <p className="text-gray-600 text-sm">Dependiendo de la complejidad, entre 1-4 semanas. Soluciones simples pueden estar listas en 24-48 horas.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3">¿Ofrecen soporte técnico?</h3>
                <p className="text-gray-600 text-sm">Sí, incluimos soporte técnico completo y capacitación para tu equipo en todos nuestros planes.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3">¿Puedo personalizar las soluciones?</h3>
                <p className="text-gray-600 text-sm">Absolutamente. Todas nuestras soluciones se adaptan a las necesidades específicas de tu negocio.</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-3">¿Qué garantías ofrecen?</h3>
                <p className="text-gray-600 text-sm">Garantizamos resultados medibles en los primeros 30 días o devolvemos tu inversión.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Contact