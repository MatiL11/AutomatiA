import AIAgents from '../components/AIAgents'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Testimonials from '../components/Testimonials'

const Home = () => {
  return (
    <div>
      <Hero />
      <HowItWorks /> 
      <AIAgents />
      <Testimonials />

      {/* Aquí puedes agregar más secciones como Features, Testimonials, etc. */}
    </div>
  )
}

export default Home