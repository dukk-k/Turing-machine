import { useCallback, useEffect, useRef, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ImportanceSection } from './components/ImportanceSection'
import { VideoSection } from './components/VideoSection'
import { SimulatorSection } from './components/SimulatorSection'
import { DecidabilitySection } from './components/DecidabilitySection'
import { TuringTestSection } from './components/TuringTestSection'
import { Footer } from './components/Footer'
import { ContextFreePage } from './pages/ContextFreePage'
import { ApplicationsPage } from './pages/ApplicationsPage'

export type PageRoute = 'turing-machine' | 'cfl' | 'applications'

const IN_PAGE_SECTIONS = new Set([
  'importance',
  'video',
  'simulator',
  'decidability',
  'turing-test',
])

function parseHash(rawHash: string): { page: PageRoute; sectionId: string | null } {
  const cleaned = rawHash.replace(/^#/, '')

  if (!cleaned || cleaned === '/' || cleaned === '/turing-machine') {
    return { page: 'turing-machine', sectionId: null }
  }

  if (cleaned === '/cfl' || cleaned.startsWith('/cfl#') || cleaned.startsWith('/cfl/')) {
    return { page: 'cfl', sectionId: null }
  }

  if (
    cleaned === '/applications' ||
    cleaned.startsWith('/applications#') ||
    cleaned.startsWith('/applications/')
  ) {
    return { page: 'applications', sectionId: null }
  }

  if (cleaned.startsWith('/turing-machine#')) {
    const section = cleaned.slice('/turing-machine#'.length)
    return {
      page: 'turing-machine',
      sectionId: IN_PAGE_SECTIONS.has(section) ? section : null,
    }
  }

  if (IN_PAGE_SECTIONS.has(cleaned)) {
    return { page: 'turing-machine', sectionId: cleaned }
  }

  return { page: 'turing-machine', sectionId: null }
}

export default function App() {
  const initial = parseHash(window.location.hash)
  const [currentPage, setCurrentPage] = useState<PageRoute>(initial.page)
  const prevPageRef = useRef<PageRoute>(initial.page)

  const scrollToSection = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }, 40)
    })
  }, [])

  useEffect(() => {
    if (initial.sectionId) {
      scrollToSection(initial.sectionId)
    }
  }, [initial.sectionId, scrollToSection])

  useEffect(() => {
    const handleHashChange = () => {
      const { page, sectionId } = parseHash(window.location.hash)
      const pageChanged = prevPageRef.current !== page
      prevPageRef.current = page
      setCurrentPage(page)

      if (sectionId) {
        scrollToSection(sectionId)
      } else if (pageChanged) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [scrollToSection])

  const handleNavigateToSimulator = useCallback(() => {
    if (window.location.hash !== '#/turing-machine#simulator') {
      window.location.hash = '#/turing-machine#simulator'
    } else {
      scrollToSection('simulator')
    }
  }, [scrollToSection])

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <Navbar
        currentPage={currentPage}
        onNavigateToSimulator={handleNavigateToSimulator}
      />
      <main className="flex-1">
        {currentPage === 'turing-machine' && (
          <>
            <Hero />
            <ImportanceSection />
            <VideoSection />
            <SimulatorSection />
            <DecidabilitySection />
            <TuringTestSection />
          </>
        )}
        {currentPage === 'cfl' && <ContextFreePage />}
        {currentPage === 'applications' && <ApplicationsPage />}
      </main>
      <Footer onNavigateToSimulator={handleNavigateToSimulator} />
    </div>
  )
}
