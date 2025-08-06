import { motion } from 'framer-motion'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "María Sánchez",
      position: "CEO, TechSolutions",
      initials: "MS",
      gradient: "from-blue-500 to-purple-600",
      text: "AutomatiA transformó completamente nuestros procesos. La automatización de tareas repetitivas nos ahorró 15 horas semanales."
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      position: "Director IT, InnovaCorps",
      initials: "CR",
      gradient: "from-green-500 to-blue-600",
      text: "La interfaz es increíblemente intuitiva. En solo una semana ya teníamos automatizados todos nuestros reportes mensuales."
    },
    {
      id: 3,
      name: "Ana López",
      position: "CFO, StartupHub",
      initials: "AL",
      gradient: "from-purple-500 to-pink-600",
      text: "ROI impresionante. En 3 meses recuperamos la inversión y ahora ahorramos miles de dólares mensuales en costos operativos."
    },
    {
      id: 4,
      name: "Jorge Martínez",
      position: "CTO, DigitalFlow",
      initials: "JM",
      gradient: "from-orange-500 to-red-600",
      text: "El soporte técnico es excepcional. Siempre están disponibles para ayudarnos a optimizar nuestros flujos de trabajo."
    },
    {
      id: 5,
      name: "Laura García",
      position: "VP Operations, ScaleUp Inc",
      initials: "LG",
      gradient: "from-teal-500 to-blue-600",
      text: "Escalabilidad perfecta. Comenzamos con un equipo pequeño y ahora manejamos operaciones de nivel enterprise sin problemas."
    },
    {
      id: 6,
      name: "Diego Pérez",
      position: "Lead Developer, CodeCraft",
      initials: "DP",
      gradient: "from-indigo-500 to-purple-600",
      text: "La integración con nuestros sistemas existentes fue sorprendentemente sencilla. Todo funcionó desde el primer día."
    }
  ]

  const StarRating = () => (
    <div className="flex mb-4">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )

  const TestimonialCard = ({ testimonial }) => (
    <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-lg w-72 flex-shrink-0">
      <StarRating />
      <p className="text-gray-700 mb-4 italic text-sm leading-relaxed">"{testimonial.text}"</p>
      <div className="flex items-center">
        <div className={`w-12 h-12 bg-gradient-to-r ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold mr-4 flex-shrink-0`}>
          {testimonial.initials}
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-gray-800 truncate">{testimonial.name}</p>
          <p className="text-gray-500 text-sm truncate">{testimonial.position}</p>
        </div>
      </div>
    </div>
  )

  return (
    <section className="pt-20 bg-[#FAFBFD] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre cómo AutomatiA está transformando empresas de todos los tamaños
          </p>
        </motion.div>
        
        {/* Contenedor con máscara para ocultar el overflow */}
        <div className="relative h-80 overflow-hidden">
          <div className="absolute inset-0">
            <motion.div 
              className="flex gap-6 h-full items-center"
              style={{
                width: 'fit-content'
              }}
              animate={{
                x: [0, -1680] // 280px (card width + gap) * 6 cards
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop"
              }}
            >
              {/* Triplicamos para asegurar continuidad */}
              {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
                <TestimonialCard 
                  key={`${testimonial.id}-${Math.floor(index / testimonials.length)}-${index % testimonials.length}`} 
                  testimonial={testimonial} 
                />
              ))}
            </motion.div>
          </div>
          
          {/* Gradientes laterales para efecto de desvanecimiento */}
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-gray-50 to-transparent pointer-events-none z-10"></div>
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-gray-50 to-transparent pointer-events-none z-10"></div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials