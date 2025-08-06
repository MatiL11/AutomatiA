import { motion } from 'framer-motion'

const TermsOfService = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen py-30 bg-[#FAFBFD] py-16">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Términos de Servicio
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Condiciones y términos de uso de los servicios de Automatia
            </p>
          </motion.div>

          {/* Content */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              
              {/* 1. Introducción */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introducción</h2>
                <p className="text-gray-700 leading-relaxed">
                  Bienvenido a <strong>Automatia</strong>, una empresa especializada en el desarrollo e implementación de agentes de automatización basados en inteligencia artificial. Al contratar nuestros servicios, aceptas los siguientes términos y condiciones. Te recomendamos leerlos detenidamente.
                </p>
              </section>

              {/* 2. Servicios */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Servicios</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Automatia ofrece soluciones de automatización mediante agentes de inteligencia artificial personalizados. Nuestros servicios incluyen:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Análisis de procesos</li>
                  <li>Desarrollo e implementación de agentes IA</li>
                  <li>Integración con sistemas existentes</li>
                  <li>Soporte técnico y mantenimiento opcional mediante suscripción mensual</li>
                </ul>
              </section>

              {/* 3. Condiciones de Pago */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Condiciones de Pago</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Los servicios se ofrecen bajo dos modalidades:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                  <li><strong>Pago por paquete</strong>: con entregables y funcionalidades definidos previamente.</li>
                  <li><strong>Pago por proyecto único</strong>: según requerimientos específicos del cliente.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  Todos los pagos deberán realizarse por adelantado, a menos que se acuerde lo contrario por escrito.
                </p>
              </section>

              {/* 4. Garantía y Política de Reembolso */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Garantía y Política de Reembolso</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Automatia se compromete a entregar soluciones funcionales y acordes a los requerimientos establecidos. Sin embargo:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                  <li>No se ofrecen reembolsos una vez iniciado el desarrollo del agente IA.</li>
                  <li>Si el cliente no queda conforme con la solución entregada, Automatia podrá ofrecer una revisión o ajuste sin costo adicional dentro de los primeros 7 días posteriores a la entrega, siempre que el requerimiento esté alineado con el alcance original del proyecto.</li>
                  <li>Para servicios de soporte técnico mensual, se podrá solicitar la cancelación con 7 días de aviso previo al siguiente ciclo de facturación.</li>
                </ul>
              </section>

              {/* 5. Uso Aceptable */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Uso Aceptable</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Queda prohibido el uso de los agentes desarrollados para actividades ilícitas, fraudulentas, dañinas o que atenten contra los derechos de terceros. El cliente es responsable del contenido, datos y acciones realizadas a través del uso de los agentes desarrollados por Automatia.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Automatia se reserva el derecho de suspender el servicio si detecta un uso que infrinja estas condiciones.
                </p>
              </section>

              {/* 6. Soporte Técnico y Mantenimiento */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Soporte Técnico y Mantenimiento</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  El soporte técnico es opcional y se ofrece bajo un plan mensual que incluye:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                  <li>Revisión y corrección de errores</li>
                  <li>Actualizaciones menores</li>
                  <li>Asistencia técnica vía correo electrónico o plataforma de soporte</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  El cliente podrá contratar este servicio al momento de adquirir el agente o en cualquier momento posterior.
                </p>
              </section>

              {/* 7. Modificaciones y Vigencia */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Modificaciones y Vigencia</h2>
                <p className="text-gray-700 leading-relaxed">
                  Automatia se reserva el derecho de modificar estos Términos de Servicio en cualquier momento. Las modificaciones se publicarán en el sitio web oficial y entrarán en vigencia a partir de su publicación.
                </p>
              </section>

              {/* Footer */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 text-center">
                  Última actualización: {new Date().toLocaleDateString('es-ES', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default TermsOfService