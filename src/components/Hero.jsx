import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <section className="relative min-h-screen min-w-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white flex items-center overflow-hidden">
      {/* Blue light effects */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/4 w-[800px] h-[600px] bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute top-20 left-1/3 w-[400px] h-[400px] bg-blue-400 opacity-15 rounded-full blur-2xl"></div>
      <div className="absolute top-10 right-1/3 w-[300px] h-[300px] bg-primary opacity-25 rounded-full blur-xl"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="text-center">
          {/* Main heading */}
          <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-8 max-w-4xl mx-auto tracking-tight">
            Automatizá tu negocio
            <br />
            con inteligencia real
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl font-medium text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
            Liberá tiempo, mejorá procesos y hacé crecer tus resultados con agentes de IA personalizados que trabajan 24/7 para vos.
          </p>
          
          {/* Action buttons */}
          <div className="flex gap-6 justify-center">
            <Link
              to="/contacto"
              className="bg-primary/20 backdrop-blur-sm border border-primary/30 hover:bg-primary/30 hover:border-primary/20 text-white px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-200 shadow-lg"
            >
              Explorá Soluciones
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero