import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  CheckIcon,
  XMarkIcon,
  StarIcon,
  BoltIcon,
  CpuChipIcon,
  ShieldCheckIcon,
  ClockIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'

const Plans = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const plans = [
    {
      name: "Esencial",
      price: "$49",
      period: "/mes",
      description: "Perfecto para pequeñas empresas que inician su automatización",
      featured: false,
      gradient: "from-gray-50 to-blue-50",
      borderColor: "border-gray-200",
      buttonStyle: "bg-gray-900 hover:bg-gray-800 text-white",
      features: {
        agents: "1 agente incluido",
        agentsList: ["Formulario, CRM o WhatsApp"],
        support: "Soporte por email",
        customization: "Configuración básica",
        delivery: "7-10 días hábiles",
        maintenance: "Básico",
        integrations: "1 integración (formulario, CRM o WhatsApp)",
        training: "Tutorial en video"
      }
    },
    {
      name: "Pro",
      price: "$99",
      period: "/mes",
      description: "Ideal para empresas en crecimiento que buscan mayor automatización",
      featured: true,
      gradient: "from-blue-50 to-indigo-100",
      borderColor: "border-[#1B3788]",
      buttonStyle: "bg-[#1B3788] hover:bg-blue-700 text-white",
      features: {
        agents: "Hasta 3 agentes",
        agentsList: ["Email", "WhatsApp", "Instagram"],
        support: "Soporte prioritario 24/7",
        customization: "Avanzada",
        delivery: "3-5 días hábiles",
        maintenance: "Completo",
        integrations: "Hasta 3 integraciones",
        training: "Capacitación personalizada"
      }
    },
    {
      name: "Premium",
      price: "$199",
      period: "/mes",
      description: "Para empresas que necesitan automatización completa y personalizada",
      featured: false,
      gradient: "from-purple-50 to-pink-50",
      borderColor: "border-purple-300",
      buttonStyle: "bg-purple-600 hover:bg-purple-700 text-white",
      features: {
        agents: "Hasta 5 agentes",
        agentsList: ["Todos los canales disponibles"],
        support: "Gerente de cuenta dedicado",
        customization: "Desarrollo a medida",
        delivery: "1-3 días hábiles",
        maintenance: "Premium",
        integrations: "Integraciones ilimitadas",
        training: "Entrenamiento completo del equipo"
      }
    },
    {
      name: "Enterprise",
      price: "A medida",
      period: "",
      description: "Soluciones empresariales con arquitectura escalable y soporte dedicado",
      featured: false,
      gradient: "from-slate-50 to-gray-100",
      borderColor: "border-slate-300",
      buttonStyle: "bg-slate-800 hover:bg-slate-900 text-white",
      features: {
        agents: "Agentes ilimitados",
        agentsList: ["Solución completa personalizada"],
        support: "Soporte enterprise 24/7",
        customization: "Desarrollo completo y consultoría",
        delivery: "Según requerimientos",
        maintenance: "SLA garantizado",
        integrations: "API completa, integraciones ilimitadas",
        training: "Programa de certificación"
      }
    }
  ]

  const features = [
    { key: 'agents', icon: CpuChipIcon, label: 'Agentes IA' },
    { key: 'support', icon: ShieldCheckIcon, label: 'Soporte' },
    { key: 'customization', icon: StarIcon, label: 'Personalización' },
    { key: 'delivery', icon: ClockIcon, label: 'Tiempo de entrega' },
    { key: 'maintenance', icon: BoltIcon, label: 'Mantenimiento' },
    { key: 'integrations', icon: UserGroupIcon, label: 'Integraciones' }
  ]

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        {/* Header */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center mt-6 mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-loose">
            Elige el plan ideal para tu{' '}
            <span className="block pb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#1B3788] to-blue-600">
              negocio
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-loose pb-2">
            Automatiza tus procesos con nuestros agentes de IA. Desde soluciones básicas hasta 
            arquitecturas empresariales completas.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={fadeInUp}
              className={`relative rounded-2xl p-8 border-2 ${plan.borderColor} bg-gradient-to-br ${plan.gradient} ${
                plan.featured ? 'transform scale-105 shadow-2xl' : 'shadow-lg hover:shadow-xl'
              } transition-all duration-300 flex flex-col`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#1B3788] text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Más Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                {features.map((feature) => {
                  const IconComponent = feature.icon
                  return (
                    <div key={feature.key} className="flex items-start gap-3">
                      <IconComponent className="w-5 h-5 text-[#1B3788] mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{feature.label}</div>
                        <div className="text-gray-600 text-sm">{plan.features[feature.key]}</div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 mt-auto ${plan.buttonStyle}`}>
                {plan.name === 'Enterprise' ? 'Solicitar Asesoría' : 'Comenzar Ahora'}
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Table */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          <div className="bg-gradient-to-r from-[#1B3788] to-blue-600 p-6">
            <h2 className="text-2xl md:text-3xl font-bold text-white text-center">
              Comparación Detallada de Planes
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-semibold text-gray-900">Características</th>
                  {plans.map((plan) => (
                    <th key={plan.name} className="text-center p-4 font-semibold text-gray-900">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {features.map((feature, index) => (
                  <tr key={feature.key} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-4 font-medium text-gray-900">{feature.label}</td>
                    {plans.map((plan) => (
                      <td key={plan.name} className="p-4 text-center text-gray-600">
                        {plan.features[feature.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* CTA Final */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="relative text-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl p-8 md:p-12 text-white overflow-hidden mt-16"
        >
          {/* Blue light effects */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[600px] h-[400px] bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
          <div className="absolute top-10 left-1/3 w-[300px] h-[300px] bg-blue-400 opacity-15 rounded-full blur-2xl"></div>
          <div className="absolute top-5 right-1/3 w-[200px] h-[200px] bg-primary opacity-25 rounded-full blur-xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              ¿No estás seguro qué plan elegir?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Nuestros expertos te ayudarán a encontrar la solución perfecta para tu negocio
            </p>
            <Link to="/contacto" className="bg-white text-[#1B3788] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl">
              Solicitar Consulta Gratuita
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Plans