import './App.css'
import './index.css';
import Footer from './pages/footer';
import Hero from './pages/hero';
import Navbar from './pages/navbar';
import Features from './pages/Features';

function App() {

  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </div>

  )
}

export default App
