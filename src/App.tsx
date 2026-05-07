import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import Compliance from './pages/Compliance'
import Home from './pages/Home'
import HowItWorks from './pages/HowItWorks'
import Pricing from './pages/Pricing'
import Resources from './pages/Resources'
import Solutions from './pages/Solutions'
import UploadJudgment from './pages/UploadJudgment'

function App() {
  return (
    <div className="min-h-screen bg-navy-950">
      <Navbar />
      <div className="relative overflow-hidden bg-hero-radial">
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/upload" element={<UploadJudgment />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
