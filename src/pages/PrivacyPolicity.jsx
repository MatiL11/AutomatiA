import { motion } from 'framer-motion'

const PrivacyPolicy = () => {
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
              Política de Privacidad
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Cómo protegemos y manejamos tu información personal en Automatia
            </p>
          </motion.div>

          {/* Content */}
          <motion.div variants={fadeInUp} className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              
              {/* Introducción */}
              <section className="mb-8">
                <p className="text-gray-700 leading-relaxed mb-4">
                  En <strong>Automatia</strong>, nos comprometemos a proteger la privacidad de nuestros clientes y usuarios. Esta política explica cómo recopilamos, usamos y protegemos tus datos personales cuando visitas nuestro sitio web o contratas nuestros servicios de automatización con inteligencia artificial.
                </p>
              </section>

              {/* 1. Información que recopilamos */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Información que recopilamos</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Podemos recopilar la siguiente información cuando interactúas con nosotros:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li><strong>Información de contacto</strong>: nombre, correo electrónico, número de teléfono, nombre comercial.</li>
                  <li><strong>Datos de facturación</strong>: información necesaria para procesar pagos.</li>
                  <li><strong>Datos técnicos</strong>: dirección IP, tipo de navegador, páginas visitadas (cookies y análisis).</li>
                  <li><strong>Información relacionada con el proyecto</strong>: descripciones de procesos internos, necesidades de automatización, flujos de trabajo, integraciones, etc.</li>
                </ul>
              </section>

              {/* 2. Cómo usamos tu información */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Cómo usamos tu información</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Utilizamos tus datos personales para:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                  <li>Prestar y mejorar nuestros servicios de automatización con IA.</li>
                  <li>Contactarte sobre tu proyecto o soporte técnico.</li>
                  <li>Enviar comunicaciones relacionadas con el servicio (como actualizaciones o facturación).</li>
                  <li>Analizar el uso de nuestro sitio web y mejorar la experiencia del usuario.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed font-semibold">
                  Nunca compartimos ni vendemos tu información personal a terceros para fines comerciales.
                </p>
              </section>

              {/* 3. Compartir información con terceros */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Compartir información con terceros</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Solo compartimos tu información con:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                  <li>Proveedores de servicios tecnológicos (como plataformas de pago o almacenamiento en la nube) cuando es necesario para operar.</li>
                  <li>Autoridades legales si fuese requerido por ley o por una orden judicial.</li>
                </ul>
              </section>

              {/* 4. Seguridad de los datos */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Seguridad de los datos</h2>
                <p className="text-gray-700 leading-relaxed">
                  Implementamos medidas técnicas y organizativas para proteger tu información contra accesos no autorizados, alteración o destrucción. Sin embargo, ningún sistema es 100% seguro. Recomendamos mantener la confidencialidad de tus credenciales de acceso y no compartirlas con terceros.
                </p>
              </section>

              {/* 5. Retención de datos */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Retención de datos</h2>
                <p className="text-gray-700 leading-relaxed">
                  Conservaremos tu información personal solo durante el tiempo necesario para cumplir con los fines establecidos en esta política, incluyendo requisitos legales, contables o de informes.
                </p>
              </section>

              {/* 6. Tus derechos */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Tus derechos</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Como usuario, tenés derecho a:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4 mb-4">
                  <li>Acceder a tus datos personales.</li>
                  <li>Solicitar su corrección o eliminación.</li>
                  <li>Retirar tu consentimiento para el tratamiento de datos.</li>
                  <li>Oponerte a ciertos usos de tus datos (como el marketing directo, si lo aplicáramos).</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  Podés ejercer estos derechos escribiéndonos a: <strong>contacto@automatia.com</strong>
                </p>
              </section>

              {/* 7. Cookies */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Cookies</h2>
                <p className="text-gray-700 leading-relaxed">
                  Utilizamos cookies y tecnologías similares para mejorar tu experiencia en nuestro sitio. Podés configurar tu navegador para bloquear algunas cookies, aunque eso podría afectar el funcionamiento de ciertas secciones del sitio.
                </p>
              </section>

              {/* 8. Cambios en esta política */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cambios en esta política</h2>
                <p className="text-gray-700 leading-relaxed">
                  Automatia se reserva el derecho de modificar esta Política de Privacidad. Si realizamos cambios importantes, te notificaremos a través del sitio web o por correo electrónico.
                </p>
              </section>

              {/* 9. Contacto */}
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Contacto</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Si tenés preguntas sobre esta política o querés ejercer tus derechos de privacidad, escribinos a:
                </p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-blue-800 font-semibold flex items-center">
                    📩 <span className="ml-2">contacto@automatia.com</span>
                  </p>
                </div>
              </section>

              {/* Footer */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-500 text-center">
                  Fecha de última actualización: {new Date().toLocaleDateString('es-ES', { 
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

export default PrivacyPolicy