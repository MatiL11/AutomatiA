import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AppRoutes from './routes/AppRoutes'
import useScrollToTop from './hooks/useScrollToTop'

function App() {
  useScrollToTop()
  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <Navbar />
      <AppRoutes />
      <Footer />
    </div>
  )
}

export default App
