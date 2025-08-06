import { motion } from 'framer-motion'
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
      gradient: "from-blue-500 to-cyan-500"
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
      gradient: "from-green-500 to-emerald-500"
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
      gradient: "from-pink-500 to-rose-500"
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
      gradient: "from-purple-500 to-indigo-500"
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
      gradient: "from-orange-500 to-red-500"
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
      gradient: "from-gray-600 to-gray-800"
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
              <span className="block text-transparent bg-clip-text bg-[#1B3788]">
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
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full"
                >
                  {/* Header with gradient */}
                  <div className={`bg-gradient-to-r ${agent.gradient} p-6 text-white`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="text-2xl font-bold">{agent.title}</h3>
                    </div>
                    <p className="mt-4 text-white/90">{agent.description}</p>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="grid md:grid-cols-2 gap-6 flex-1">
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
                              <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-gray-600 text-sm">{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-gray-100">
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
          <motion.div variants={fadeInUp} className="text-center bg-gradient-to-r from-primary to-primary-600 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Creamos soluciones personalizadas para tus necesidades específicas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-all duration-200">
                Consulta Personalizada
              </button>
              <button className="border border-white text-white hover:bg-white hover:text-primary px-8 py-3 rounded-lg font-semibold transition-all duration-200">
                Ver Todos los Casos
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Solutions