import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AlmaCaseStudy from './pages/AlmaCaseStudy'

export default function App() {
  return (
    <div className="app">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/alma" element={<AlmaCaseStudy />} />
        </Routes>
      </main>
    </div>
  )
}
