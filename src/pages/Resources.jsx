import { motion } from 'framer-motion'
import { 
  BookOpenIcon,
  DocumentTextIcon,
  PlayIcon,
  WrenchScrewdriverIcon,
  ArrowDownTrayIcon,
  CalendarDaysIcon,
  ClockIcon,
  UserIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline'

const Resources = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const blogPosts = [
    {
      title: "10 Procesos que Puedes Automatizar Hoy Mismo",
      excerpt: "Descubre las tareas repetitivas que están consumiendo tiempo valioso en tu empresa y cómo automatizarlas.",
      category: "Automatización",
      readTime: "5 min",
      date: "15 Nov 2024",
      image: "/api/placeholder/400/250"
    },
    {
      title: "IA Conversacional: El Futuro del Servicio al Cliente",
      excerpt: "Cómo los chatbots inteligentes están revolucionando la atención al cliente y mejorando la satisfacción.",
      category: "Inteligencia Artificial",
      readTime: "7 min",
      date: "12 Nov 2024",
      image: "/api/placeholder/400/250"
    },
    {
      title: "Aumenta tu Productividad con Agentes de IA",
      excerpt: "Estrategias prácticas para implementar agentes de IA que multipliquen la eficiencia de tu equipo.",
      category: "Productividad",
      readTime: "6 min",
      date: "08 Nov 2024",
      image: "/api/placeholder/400/250"
    }
  ]

  const guides = [
    {
      title: "Guía Completa de Automatización para PyMEs",
      description: "Todo lo que necesitas saber para comenzar a automatizar tu negocio desde cero.",
      pages: "45 páginas",
      format: "PDF",
      icon: DocumentTextIcon
    },
    {
      title: "Ebook: IA para Empresas - Casos de Uso Reales",
      description: "Ejemplos prácticos de cómo empresas reales han implementado IA con éxito.",
      pages: "60 páginas",
      format: "PDF",
      icon: BookOpenIcon
    },
    {
      title: "Checklist: Preparando tu Empresa para la IA",
      description: "Lista de verificación paso a paso para evaluar la readiness de tu organización.",
      pages: "12 páginas",
      format: "PDF",
      icon: DocumentTextIcon
    }
  ]

  const webinars = [
    {
      title: "Automatización sin Código: Primeros Pasos",
      description: "Aprende a crear tus primeros flujos automatizados sin necesidad de programar.",
      duration: "45 min",
      type: "Webinar",
      status: "Disponible"
    },
    {
      title: "ROI de la Automatización: Cómo Medir el Éxito",
      description: "Métricas clave y metodologías para evaluar el retorno de inversión en automatización.",
      duration: "30 min",
      type: "Video",
      status: "Disponible"
    },
    {
      title: "Implementación de Chatbots: Mejores Prácticas",
      description: "Estrategias probadas para diseñar e implementar chatbots efectivos.",
      duration: "60 min",
      type: "Webinar",
      status: "Próximamente"
    }
  ]

  const tools = [
    {
      title: "Calculadora de ROI para Automatización",
      description: "Herramienta interactiva para calcular el retorno de inversión de tus proyectos de automatización.",
      type: "Herramienta Web",
      icon: WrenchScrewdriverIcon
    },
    {
      title: "Plantilla de Mapeo de Procesos",
      description: "Template en Excel para documentar y analizar tus procesos actuales antes de automatizar.",
      type: "Excel Template",
      icon: DocumentTextIcon
    },
    {
      title: "Kit de Prompts para IA Conversacional",
      description: "Colección de prompts optimizados para entrenar chatbots en diferentes industrias.",
      type: "Documento",
      icon: BookOpenIcon
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative container mx-auto px-4 py-24 md:py-32">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Recursos para{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Automatizar
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
              Guías, herramientas y contenido experto para acelerar tu transformación digital
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Blog Section */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Blog de Automatización</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Artículos actualizados sobre automatización, IA y productividad empresarial
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#1B3788] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center gap-1">
                      <ClockIcon className="w-4 h-4" />
                      {post.readTime}
                    </div>
                    <div className="flex items-center gap-1">
                      <CalendarDaysIcon className="w-4 h-4" />
                      {post.date}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#1B3788] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <button className="text-[#1B3788] font-semibold hover:text-blue-700 transition-colors">
                    Leer más →
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* Guides Section */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Guías Gratuitas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descarga recursos completos para implementar automatización en tu empresa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guides.map((guide, index) => {
              const IconComponent = guide.icon
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-[#1B3788] rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{guide.title}</h3>
                  <p className="text-gray-600 mb-4">{guide.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                    <span>{guide.pages}</span>
                    <span className="bg-white px-3 py-1 rounded-full">{guide.format}</span>
                  </div>
                  <button className="w-full bg-[#1B3788] hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                    <ArrowDownTrayIcon className="w-5 h-5" />
                    Descargar Gratis
                  </button>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Webinars Section */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Webinars y Videos</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contenido audiovisual para profundizar en automatización e IA
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webinars.map((webinar, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative bg-gradient-to-br from-purple-500 to-pink-500 h-48 flex items-center justify-center">
                  <PlayIcon className="w-16 h-16 text-white group-hover:scale-110 transition-transform" />
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      webinar.status === 'Disponible' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-yellow-500 text-white'
                    }`}>
                      {webinar.status}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="bg-gray-100 px-3 py-1 rounded-full">{webinar.type}</span>
                    <div className="flex items-center gap-1">
                      <ClockIcon className="w-4 h-4" />
                      {webinar.duration}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{webinar.title}</h3>
                  <p className="text-gray-600 mb-6">{webinar.description}</p>
                  <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                    webinar.status === 'Disponible'
                      ? 'bg-purple-600 hover:bg-purple-700 text-white'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}>
                    {webinar.status === 'Disponible' ? 'Ver Ahora' : 'Próximamente'}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Tools Section */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Herramientas y Plantillas</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Recursos prácticos para acelerar tu implementación de automatización
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool, index) => {
              const IconComponent = tool.icon
              return (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-green-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{tool.title}</h3>
                  <p className="text-gray-600 mb-4">{tool.description}</p>
                  <div className="mb-6">
                    <span className="bg-white px-3 py-1 rounded-full text-sm text-gray-600">{tool.type}</span>
                  </div>
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2">
                    <ArrowDownTrayIcon className="w-5 h-5" />
                    Acceder Gratis
                  </button>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Newsletter CTA */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="relative overflow-hidden"
        >
          <div className="bg-gradient-to-br from-[#1B3788] to-blue-600 rounded-3xl p-12 md:p-16 text-center relative">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
              <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                ¿Quieres más recursos como estos?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
                Suscribite a nuestro newsletter y recibe contenido exclusivo, guías avanzadas y las últimas tendencias en automatización directamente en tu inbox.
              </p>
              
              <div className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <EnvelopeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input 
                      type="email" 
                      placeholder="tu@email.com"
                      className="w-full pl-10 pr-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-blue-300 focus:outline-none"
                    />
                  </div>
                  <button className="bg-white hover:bg-gray-100 text-[#1B3788] px-8 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap">
                    Suscribirme Gratis
                  </button>
                </div>
                <p className="text-blue-200 text-sm mt-4">
                  Sin spam. Cancela cuando quieras. 📧
                </p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}

export default Resources