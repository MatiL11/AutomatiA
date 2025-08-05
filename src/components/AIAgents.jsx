import React from 'react'
import emailAgentIcon from '../assets/emailAgent.png'
import instagramAgentIcon from '../assets/instagramAgent.png'
import whatsappAgentIcon from '../assets/whatsappAgent.png'

const AIAgents = () => {
  const agents = [
    {
      id: 1,
      description: "Responde correos al instante, organizá tu bandeja y hacé seguimiento sin mover un dedo.",
      icon: emailAgentIcon,
      isImage: true,
      features: ["Respuestas automáticas personalizadas", "Organización inteligente de correos", "Seguimiento proactivo de leads"]
    },
    {
      id: 2,
      description: "Generá contenido en piloto automático y mantené tu Instagram activo todos los días.",
      icon: instagramAgentIcon,
      isImage: true,
      features: ["Generación creativa de contenido", "Publicaciones programadas", "Análisis de interacción y alcance"]
    },
    {
      id: 3,
      description: "Atendé consultas en tiempo real, calificá clientes potenciales y escalá solo lo importante.",
      icon: whatsappAgentIcon,
      isImage: true,
      features: ["Respuesta automática 24/7", "Calificación inteligente de leads", "Escalado de casos complejos al equipo"]
    }
  ]

  return (
    <section className="py-20 bg-[#FAFBFD] overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 max-w-4xl mx-auto leading-tight">
            Automatizá tareas clave
            <br />
            Enfocate en lo que realmente importa
          </h2>
          <p className="text-lg font-medium text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nuestros agentes inteligentes ejecutan tareas repetitivas con precisión y eficiencia, para que puedas escalar sin fricción.
          </p>
        </div>

        {/* AI Agents Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {agents.map((agent) => (
            <div 
              key={agent.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 lg:p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group max-w-sm mx-auto w-full"
            >
              {/* Icon */}
              <div className="group-hover:scale-110 transition-transform duration-300">
                {agent.isImage ? (
                  <img 
                    src={agent.icon} 
                    alt={agent.title}
                    className="w-full h-48 sm:h-56 lg:h-62 object-cover rounded-lg mb-4"
                  />
                ) : (
                  <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                    {agent.icon}
                  </div>
                )}
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {agent.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 font-medium mb-6 leading-relaxed text-sm lg:text-base">
                {agent.description}
              </p>
              
              {/* Features */}
              <ul className="space-y-2">
                {agent.features.map((feature, index) => (
                  <li key={index} className="flex items-start text-sm text-gray-700">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0 mt-2"></div>
                    <span className="font-medium leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-300 text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group">
                  <span className="flex items-center justify-between gap-2">
                    Conocer más
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AIAgents