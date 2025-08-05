import AIAgents from '../components/AIAgents'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'

const Home = () => {
  return (
    <div>
      <Hero />
      <AIAgents />
      <HowItWorks /> 
      {/* Aquí puedes agregar más secciones como Features, Testimonials, etc. */}
    </div>
  )
}

export default Home