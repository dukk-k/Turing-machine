import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ImportanceSection } from './components/ImportanceSection'
import { VideoSection } from './components/VideoSection'
import { SimulatorSection } from './components/SimulatorSection'
import { DecidabilitySection } from './components/DecidabilitySection'
import { TuringTestSection } from './components/TuringTestSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ImportanceSection />
        <VideoSection />
        <SimulatorSection />
        <DecidabilitySection />
        <TuringTestSection />
      </main>
      <Footer />
    </div>
  )
}
