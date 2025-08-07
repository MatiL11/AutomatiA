import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  EnvelopeIcon, 
  ChatBubbleLeftRightIcon, 
  CameraIcon,
  CogIcon,
  PhoneIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline'

const Solutions = () => {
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

  const agents = [
    {
      id: 1,
      title: "Agente de Emails",
      icon: EnvelopeIcon,
      description: "Automatiza tu comunicación por email con respuestas inteligentes y personalizadas.",
      benefits: [
        "Respuestas automáticas 24/7",
        "Clasificación inteligente de emails",
        "Seguimiento de leads automático",
        "Integración con CRM"
      ],
      useCases: [
        "Atención al cliente",
        "Generación de leads",
        "Seguimiento de ventas",
        "Soporte técnico"
      ],
      gradient: "from-slate-400 to-slate-600"
    },
    {
      id: 2,
      title: "Agente de WhatsApp",
      icon: ChatBubbleLeftRightIcon,
      description: "Conecta con tus clientes a través de WhatsApp con conversaciones naturales y efectivas.",
      benefits: [
        "Conversaciones naturales",
        "Respuesta inmediata",
        "Integración con catálogos",
        "Métricas de conversación"
      ],
      useCases: [
        "Ventas directas",
        "Reservas y citas",
        "Soporte al cliente",
        "Notificaciones automáticas"
      ],
      gradient: "from-emerald-400 to-emerald-600"
    },
    {
      id: 3,
      title: "Agente de Contenido para Instagram",
      icon: CameraIcon,
      description: "Crea y programa contenido atractivo para Instagram de forma automática.",
      benefits: [
        "Generación de contenido automático",
        "Programación inteligente",
        "Análisis de engagement",
        "Hashtags optimizados"
      ],
      useCases: [
        "Marketing de contenido",
        "Promoción de productos",
        "Engagement con audiencia",
        "Crecimiento orgánico"
      ],
      gradient: "from-rose-400 to-rose-600"
    },
    {
      id: 4,
      title: "Agente de Llamadas",
      icon: PhoneIcon,
      description: "Automatiza llamadas de ventas y seguimiento con conversaciones naturales por voz.",
      benefits: [
        "Llamadas automáticas",
        "Voz natural y humana",
        "Calificación de leads",
        "Reportes detallados"
      ],
      useCases: [
        "Prospección de ventas",
        "Seguimiento de clientes",
        "Encuestas telefónicas",
        "Recordatorios de citas"
      ],
      gradient: "from-indigo-400 to-indigo-600"
    },
    {
      id: 5,
      title: "Agente de Documentos",
      icon: DocumentTextIcon,
      description: "Procesa y analiza documentos automáticamente para extraer información valiosa.",
      benefits: [
        "Extracción de datos automática",
        "Análisis de documentos",
        "Clasificación inteligente",
        "Integración con sistemas"
      ],
      useCases: [
        "Procesamiento de facturas",
        "Análisis de contratos",
        "Gestión documental",
        "Compliance automático"
      ],
      gradient: "from-orange-400 to-red-600"
    },
    {
      id: 6,
      title: "Automatización Personalizada",
      icon: CogIcon,
      description: "Soluciones a medida para tus necesidades específicas de automatización.",
      benefits: [
        "Desarrollo a medida",
        "Integración completa",
        "Escalabilidad garantizada",
        "Soporte especializado"
      ],
      useCases: [
        "Procesos únicos",
        "Integraciones complejas",
        "Workflows específicos",
        "Soluciones enterprise"
      ],
      gradient: "from-gray-400 to-gray-600"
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
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Soluciones de Automatización
              <span className="block pb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#1B3788] to-blue-600">
                con IA
              </span>
            </h1>
            <p className="text-xl md:text-xl text-gray-600 max-w-2xl mx-auto">
              Agentes inteligentes para cada necesidad de tu negocio
            </p>
          </motion.div>

          {/* Agents Grid */}
          <motion.div variants={fadeInUp} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {agents.map((agent, index) => {
              const IconComponent = agent.icon
              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full relative"
                >
                  {/* Header with gradient and light effects */}
                  <div className={`bg-gradient-to-r ${agent.gradient} p-6 text-white relative overflow-hidden`}>
                    {/* Light effects */}
                    <div className="absolute inset-0">
                      <div className="absolute top-0 left-1/4 w-32 h-32 bg-white/10 rounded-full blur-xl opacity-60"></div>
                      <div className="absolute bottom-0 right-1/4 w-24 h-24 bg-white/15 rounded-full blur-lg opacity-40"></div>
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
                    </div>
                    
                    <div className="flex items-center space-x-4 relative z-10">
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center relative">
                        {/* Icon light effects */}
                        <div className="absolute inset-0 bg-white/10 rounded-lg blur-sm"></div>
                        <div className="absolute inset-0 bg-white/5 rounded-lg blur-md"></div>
                        <IconComponent className="w-6 h-6 relative z-10" />
                      </div>
                      <h3 className="text-2xl font-bold relative z-10">{agent.title}</h3>
                    </div>
                    <p className="mt-4 text-white/90 relative z-10">{agent.description}</p>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col relative">
                    {/* Subtle background light effect */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/30 rounded-full blur-3xl opacity-20"></div>
                    
                    <div className="grid md:grid-cols-2 gap-6 flex-1 relative z-10">
                      {/* Benefits */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Beneficios</h4>
                        <ul className="space-y-2">
                          {agent.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-600 text-sm">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Use Cases */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Casos de Uso</h4>
                        <ul className="space-y-2">
                          {agent.useCases.map((useCase, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-600 text-sm">{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-gray-100 relative z-10">
                      <button className="flex-1 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 text-center">
                        Ver en Acción
                      </button>
                      <button className="flex-1 border border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 text-center">
                        Solicitar Demo
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div variants={fadeInUp} className="relative text-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl p-8 md:p-12 text-white overflow-hidden">
            {/* Blue light effects */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[600px] h-[400px] bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
            <div className="absolute top-10 left-1/3 w-[300px] h-[300px] bg-blue-400 opacity-15 rounded-full blur-2xl"></div>
            <div className="absolute top-5 right-1/3 w-[200px] h-[200px] bg-primary opacity-25 rounded-full blur-xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                ¿No encuentras lo que buscas?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Creamos soluciones personalizadas para tus necesidades específicas
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/contacto" 
                  className="bg-white text-[#1B3788] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl inline-block text-center"
                >
                  Consulta Personalizada
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Solutions