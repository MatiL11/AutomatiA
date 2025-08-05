import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import searchImage from '../assets/search.png'
import createImage from '../assets/create.png'
import rocketImage from '../assets/impulse.png'

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      id: 1,
      title: "Analizamos tus procesos",
      shortTitle: "Analizamos",
      description: "Detectamos las tareas repetitivas que consumen tiempo y recursos en tu negocio. Nuestro equipo analiza tus flujos actuales para identificar oportunidades de automatización de alto impacto.",
      features: [
        "Diagnóstico de procesos operativos",
        "Identificación de tareas repetitivas",
        "Relevamiento de herramientas y sistemas existentes",
        "Detección de oportunidades de mejora"
      ],
      image: searchImage,
      icon: <img width="64" height="64" src="https://img.icons8.com/ios-glyphs/64/fine-print--v1.png" alt="analyze" className='w-10 h-10 invert'/>,

      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      title: "Diseñamos tu agente IA",
      shortTitle: "Diseñamos",
      description: "Creamos un agente de inteligencia artificial a medida, que se adapta perfectamente a tus flujos de trabajo y se integra con tus herramientas actuales.",
      features: [
        "Diseño de soluciones personalizadas",
        "Configuración de integraciones",
        "Definición de respuestas y comportamientos",
        "Capacitación inicial del agente"
      ],
      image: createImage,
      icon: <img width="64" height="64" src="https://img.icons8.com/ios-filled/64/design--v1.png" alt="design" className='w-9 h-9 invert'/>,

      color: "from-blue-500 to-blue-600"
    },
    {
      id: 3,
      title: "Automatizás tus procesos",
      shortTitle: "Automatizás",
      description: "Implementamos tu agente y te acompañamos durante todo el proceso para asegurar resultados reales desde el primer día.",
      features: [
        "Operación 24/7 sin interrupciones",
        "Acompañamiento continuo",
        "Reportes y análisis detallados",
        "Medición de resultados y optimización"
      ],
      image: rocketImage,
      icon: <img width="64" height="64" src="https://img.icons8.com/ios-glyphs/64/rocket.png" alt="rocket" className='w-10 h-10 invert'/>,

      color: "from-blue-500 to-blue-600"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  const contentVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5
      }
    },
    exit: {
      opacity: 0,
      x: 30,
      transition: {
        duration: 0.3
      }
    }
  }

  return (
    <section className="py-20 bg-[#FAFBFD] overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mb-6 leading-tight">
            ¿Cómo funciona?
          </h2>
          <p className="text-lg font-medium text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Tres simples pasos para transformar tu negocio con inteligencia artificial
          </p>
        </motion.div>

        {/* Steps Navigation - Nuevo diseño como títulos */}
        <motion.div 
          className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              variants={itemVariants}
              onClick={() => setActiveStep(index)}
              className="relative cursor-pointer group"
            >
              {/* Línea naranja superior para el paso activo */}
              {activeStep === index && (
                <motion.div
                  className="absolute -top-4 left-0 right-0 h-1 bg-primary rounded-full"
                  layoutId="activeIndicator"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              {/* Título del paso */}
              <div className="text-center">
                <h3 className={`text-xl lg:text-2xl font-bold transition-colors duration-300 ${
                  activeStep === index
                    ? 'text-black'
                    : 'text-gray-500 group-hover:text-gray-700'
                }`}>
                  {step.shortTitle}
                </h3>
                <div className={`text-sm font-medium mt-1 transition-colors duration-300 ${
                  activeStep === index
                    ? 'text-primary'
                    : 'text-gray-400 group-hover:text-gray-500'
                }`}>
                  Paso {step.id}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Content Area */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Information */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${steps[activeStep].color} flex items-center justify-center text-white text-2xl shadow-lg`}>
                  {steps[activeStep].icon}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                    Paso {steps[activeStep].id}
                  </div>
                  <h3 className="text-3xl font-black text-gray-900">
                    {steps[activeStep].title}
                  </h3>
                </div>
              </div>
              
              <p className="text-lg text-gray-600 leading-relaxed font-medium">
                {steps[activeStep].description}
              </p>
              
              <div className="space-y-3">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Características principales:</h4>
                {steps[activeStep].features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${steps[activeStep].color} mt-2 flex-shrink-0 flex items-center justify-center`}>
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium leading-relaxed">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Side - Image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              variants={contentVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative"
            >
              <div className="relative flex items-center justify-center w-full h-96 lg:h-[450px]">
                <img
                  src={steps[activeStep].image}
                  alt={steps[activeStep].title}
                  className="w-auto h-auto max-w-[550px] max-h-[450px] object-contain"
                />
              </div>
              <div className="relative overflow-hidden rounded-3xl shadow-2xl flex items-center justify-center">
                <div className={`absolute inset-0 bg-gradient-to-t ${steps[activeStep].color} opacity-20`}></div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* CTA Button */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="relative bg-gradient-to-r from-[#3957ED] to-[#8B5CF6] text-white font-black px-12 py-4 rounded-2xl text-lg shadow-2xl overflow-hidden group"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 flex items-center gap-3">
              Comenzar Ahora
              <motion.svg 
                className="w-6 h-6"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
            </span>
            
            {/* Hover effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-[#4F46E5] to-[#9333EA] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </motion.button>
          
          <motion.p 
            className="text-gray-500 text-sm mt-4 font-medium"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks