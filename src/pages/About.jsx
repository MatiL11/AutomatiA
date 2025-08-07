import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  HeartIcon, 
  EyeIcon, 
  LightBulbIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  CpuChipIcon,
  NoSymbolIcon,
  BoltIcon
} from '@heroicons/react/24/outline'

const About = () => {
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

  const values = [
    {
      icon: HeartIcon,
      title: "Simplicidad",
      description: "Creamos soluciones que cualquier persona puede usar, sin necesidad de conocimientos técnicos.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: UserGroupIcon,
      title: "Empatía",
      description: "Escuchamos a nuestros clientes para entender sus desafíos y diseñar soluciones a medida.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: LightBulbIcon,
      title: "Innovación útil",
      description: "No hacemos IA por moda, sino para resolver problemas reales de forma práctica.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: ShieldCheckIcon,
      title: "Compromiso",
      description: "Acompañamos a nuestros clientes en cada paso, brindando soporte continuo y cercano.",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      icon: EyeIcon,
      title: "Transparencia",
      description: "Comunicamos con claridad, sin letras chicas ni promesas vacías.",
      gradient: "from-pink-500 to-rose-500"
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
              Quiénes
              <span className="block pb-2 text-transparent bg-clip-text bg-gradient-to-r from-[#1B3788] to-blue-600">
                somos
              </span>
            </h1>
            <p className="text-xl md:text-xl text-gray-600 max-w-2xl mx-auto">
              Conoce la historia, misión y valores que nos impulsan a transformar la forma en que trabajas
            </p>
          </motion.div>

          {/* Historia */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Nuestra Historia
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
              <p className="mb-6">
                Automatia nació con una visión clara: democratizar el acceso a la inteligencia artificial para emprendedores, profesionales y pequeños negocios. En un mundo cada vez más digital y acelerado, detectamos que muchas tareas repetitivas consumen tiempo valioso que podría destinarse a crecer y tomar mejores decisiones.
              </p>
              <p className="mb-6">
                Desde nuestros inicios, combinamos tecnología de vanguardia con un enfoque humano, desarrollando agentes de automatización inteligentes que se adaptan a los procesos únicos de cada cliente. Sin necesidad de conocimientos técnicos, sin complicaciones. Solo resultados.
              </p>
              <p className="mb-6">
                Con cada implementación, reafirmamos nuestro propósito: transformar la forma en que las personas trabajan, ayudándolas a enfocarse en lo que realmente importa.
              </p>
              <p>
                Hoy, Automatia continúa expandiéndose, ofreciendo soluciones accesibles, efectivas y personalizadas para todos los que quieren dar el siguiente paso hacia la eficiencia y la innovación.
              </p>
            </div>
          </motion.div>

          {/* Misión y Visión */}
          <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-8">
            {/* Misión */}
            <div className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl p-8 text-white overflow-hidden">
              {/* Blue light effects */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[300px] h-[200px] bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
              <div className="absolute top-4 left-1/4 w-[150px] h-[150px] bg-blue-400 opacity-15 rounded-full blur-2xl"></div>
              <div className="absolute top-2 right-1/4 w-[100px] h-[100px] bg-primary opacity-25 rounded-full blur-xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <HeartIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">Misión</h3>
                </div>
                <p className="text-white/90 leading-relaxed">
                  Ayudar a negocios y profesionales a recuperar su tiempo y potenciar su productividad mediante soluciones de automatización con inteligencia artificial, simples, efectivas y adaptadas a sus procesos.
                </p>
              </div>
            </div>

            {/* Visión */}
            <div className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 rounded-2xl p-8 text-white overflow-hidden">
              {/* Purple light effects */}
              <div className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/4 w-[300px] h-[200px] bg-purple-500 opacity-20 rounded-full blur-3xl"></div>
              <div className="absolute top-4 right-1/4 w-[150px] h-[150px] bg-purple-400 opacity-15 rounded-full blur-2xl"></div>
              <div className="absolute top-2 left-1/4 w-[100px] h-[100px] bg-indigo-500 opacity-25 rounded-full blur-xl"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                    <EyeIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold">Visión</h3>
                </div>
                <p className="text-white/90 leading-relaxed">
                  Ser la empresa líder en automatización accesible en Latinoamérica, facilitando el crecimiento de miles de emprendimientos, profesionales y pequeños negocios a través de soluciones inteligentes sin fricción.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Valores */}
          <motion.div variants={fadeInUp}>
            <div className="text-center pt-10 mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Nuestros Valores
                </h2>
              </div>
            </div>
            
            {/* Timeline vertical con línea central */}
            <div className="relative max-w-4xl mx-auto">
              {/* Línea central vertical animada */}
              <motion.div 
                initial={{ height: 0 }}
                whileInView={{ height: '100%' }}
                transition={{ duration: 2, ease: "easeInOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-[#1B3788] rounded-full opacity-60"
              ></motion.div>
              
              {/* Valores alternados */}
              <div className="space-y-16">
                {values.map((value, index) => {
                  const IconComponent = value.icon
                  const isLeft = index % 2 === 0
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: isLeft ? -100 : 100, scale: 0.8 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      transition={{ 
                        duration: 0.8, 
                        delay: index * 0.3,
                        ease: "easeOut"
                      }}
                      viewport={{ once: true, margin: "-50px" }}
                      className={`relative flex items-center ${
                        isLeft ? 'justify-start' : 'justify-end'
                      }`}
                    >
                      {/* Círculo indicador en la línea central */}
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: index * 0.3 + 0.4,
                          type: "spring",
                          stiffness: 200
                        }}
                        viewport={{ once: true }}
                        className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-4 border-[#1B3788] rounded-full z-10 shadow-lg"
                      ></motion.div>
                      
                      {/* Tarjeta del valor */}
                      <div className={`w-5/12 ${
                        isLeft ? 'mr-auto pr-8' : 'ml-auto pl-8'
                      }`}>
                        <motion.div
                          whileHover={{ scale: 1.02, y: -5 }}
                          whileInView={{ rotateY: 0 }}
                          initial={{ rotateY: isLeft ? -15 : 15 }}
                          transition={{ duration: 0.6, delay: index * 0.3 + 0.2 }}
                          viewport={{ once: true }}
                          className="bg-white flex flex-col items-center rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100"
                        >
                          <motion.div 
                            initial={{ scale: 0, rotate: -180 }}
                            whileInView={{ scale: 1, rotate: 0 }}
                            transition={{ 
                              duration: 0.6, 
                              delay: index * 0.3 + 0.6,
                              type: "spring"
                            }}
                            viewport={{ once: true }}
                            className={`relative w-12 h-12 bg-gradient-to-r ${value.gradient} rounded-lg flex items-center justify-center mb-4 overflow-hidden`}
                          >
                            {/* Blue light effects for each icon */}
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[40px] h-[30px] bg-blue-500 opacity-20 rounded-full blur-lg"></div>
                            <div className="absolute top-1 left-1/4 w-[20px] h-[20px] bg-blue-400 opacity-15 rounded-full blur-md"></div>
                            <div className="absolute top-0 right-1/4 w-[15px] h-[15px] bg-primary opacity-25 rounded-full blur-sm"></div>
                            <IconComponent className="w-6 h-6 text-white relative z-10" />
                          </motion.div>
                          <motion.h4 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.3 + 0.8 }}
                            viewport={{ once: true }}
                            className="text-xl font-bold text-gray-900 mb-3 text-center"
                          >
                            {value.title}
                          </motion.h4>
                          <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.3 + 1 }}
                            viewport={{ once: true }}
                            className="text-gray-600 text-center leading-relaxed"
                          >
                            {value.description}
                          </motion.p>
                        </motion.div>
                      </div>
                      
                      {/* Línea conectora hacia el centro */}
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: '2rem' }}
                        transition={{ 
                          duration: 0.6, 
                          delay: index * 0.3 + 0.5,
                          ease: "easeOut"
                        }}
                        viewport={{ once: true }}
                        className={`absolute top-1/2 transform -translate-y-1/2 h-0.5 ${
                          isLeft 
                            ? 'left-1/2 ml-2 bg-gradient-to-r from-[#1B3788] to-transparent' 
                            : 'right-1/2 mr-2 bg-gradient-to-r from-transparent to-[#1B3788]'
                        }`}
                      ></motion.div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </motion.div>

          {/* Enfoque Diferencial */}
          <motion.div variants={fadeInUp} className="rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Nuestro Enfoque Diferencial
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="relative w-16 h-16 bg-gradient-to-br from-[#1B3788] to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                  {/* Blue light effects */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[50px] h-[40px] bg-blue-500 opacity-20 rounded-full blur-lg"></div>
                  <div className="absolute top-2 left-1/4 w-[25px] h-[25px] bg-blue-400 opacity-15 rounded-full blur-md"></div>
                  <div className="absolute top-1 right-1/4 w-[20px] h-[20px] bg-primary opacity-25 rounded-full blur-sm"></div>
                  <CpuChipIcon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">IA a Medida</h4>
                <p className="text-gray-600">Desarrollamos soluciones específicas para tus procesos únicos</p>
              </div>
              <div className="text-center">
                <div className="relative w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                  {/* Blue light effects */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[50px] h-[40px] bg-blue-500 opacity-20 rounded-full blur-lg"></div>
                  <div className="absolute top-2 left-1/4 w-[25px] h-[25px] bg-blue-400 opacity-15 rounded-full blur-md"></div>
                  <div className="absolute top-1 right-1/4 w-[20px] h-[20px] bg-primary opacity-25 rounded-full blur-sm"></div>
                  <NoSymbolIcon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Sin Código</h4>
                <p className="text-gray-600">No necesitas conocimientos técnicos para implementar nuestras soluciones</p>
              </div>
              <div className="text-center">
                <div className="relative w-16 h-16 bg-gradient-to-br from-[#1B3788] to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                  {/* Blue light effects */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[50px] h-[40px] bg-blue-500 opacity-20 rounded-full blur-lg"></div>
                  <div className="absolute top-2 left-1/4 w-[25px] h-[25px] bg-blue-400 opacity-15 rounded-full blur-md"></div>
                  <div className="absolute top-1 right-1/4 w-[20px] h-[20px] bg-primary opacity-25 rounded-full blur-sm"></div>
                  <BoltIcon className="w-8 h-8 text-white relative z-10" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">Implementación Rápida</h4>
                <p className="text-gray-600">Resultados visibles desde el primer día de implementación</p>
              </div>
            </div>
          </motion.div>

          {/* CTA Final */}
          <motion.div variants={fadeInUp} className="relative text-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-2xl p-8 md:p-12 text-white overflow-hidden">
            {/* Blue light effects */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[600px] h-[400px] bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
            <div className="absolute top-10 left-1/3 w-[300px] h-[300px] bg-blue-400 opacity-15 rounded-full blur-2xl"></div>
            <div className="absolute top-5 right-1/3 w-[200px] h-[200px] bg-primary opacity-25 rounded-full blur-xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                ¿Listo para transformar tu negocio?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Hablemos sobre cómo podemos ayudarte a automatizar tus procesos
              </p>
              <Link to="/contacto" className="bg-white text-[#1B3788] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl">
                Hablemos sobre tu negocio
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default About