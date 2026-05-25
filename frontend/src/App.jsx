import './App.css'
import HeroSection from './components/HeroSection.jsx'
import WorkersSection from './components/WorkersSection.jsx'
import EquipmentSection from './components/EquipmentSection.jsx'

function App() {
  return (
    <main className="landing-page">
      <HeroSection />
      <WorkersSection />
      <EquipmentSection />
    </main>
  )
}

export default App
