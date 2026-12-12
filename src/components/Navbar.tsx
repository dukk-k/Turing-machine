import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import type { PageRoute } from '../App'

interface NavbarProps {
  currentPage: PageRoute
  onNavigateToSimulator: () => void
}

const PAGE_LINKS: Array<{
  id: PageRoute
  label: string
  href: string
  activeClass: string
}> = [
  {
    id: 'turing-machine',
    label: 'Turing Machine',
    href: '#/turing-machine',
    activeClass: 'bg-[var(--color-tint-mint)] text-[var(--color-ink)] font-semibold',
  },
  {
    id: 'cfl',
    label: 'Context-Free',
    href: '#/cfl',
    activeClass: 'bg-[var(--color-tint-butter)] text-[var(--color-ink)] font-semibold',
  },
  {
    id: 'applications',
    label: 'Applications',
    href: '#/applications',
    activeClass: 'bg-[var(--color-tint-peach)] text-[var(--color-ink)] font-semibold',
  },
]

export function Navbar({ currentPage, onNavigateToSimulator }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-canvas)] border-b border-[var(--color-hairline-soft)]">
      <div className="max-w-[1088px] mx-auto px-5 sm:px-8 h-[88px] flex items-center justify-between gap-4">
        {/* Left: Logo + Hairline Divider + Page Links */}
        <div className="flex items-center gap-6">
          <a
            href="#/turing-machine"
            className="flex items-center gap-2.5 text-[var(--color-ink)] no-underline shrink-0"
          >
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-[8px] bg-[var(--color-primary)] text-white flex items-center justify-center font-mono-code text-sm font-semibold shadow-[0_2px_0_0_var(--color-primary-lip)]"
            >
              AL
            </span>
            <span className="font-display font-semibold text-[21px] tracking-[-0.3px] text-[var(--color-ink)]">
              AutomataLab
            </span>
          </a>

          <span
            aria-hidden="true"
            className="hidden md:inline-block w-px h-6 bg-[var(--color-hairline)]"
          />

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
            {PAGE_LINKS.map((link) => {
              const isActive = currentPage === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-2 rounded-[15px] text-[15.5px] leading-[20.93px] tracking-[0.16px] transition-colors no-underline ${
                    isActive
                      ? link.activeClass
                      : 'font-medium text-[var(--color-ink)] hover:bg-[var(--color-fill-subtle)]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>
        </div>

        {/* Right: Compact Red CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onNavigateToSimulator}
            className="btn-primary-sm shrink-0 border-0"
          >
            Try Simulator
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-[var(--color-fill-subtle)] text-[var(--color-ink)] hover:bg-[#e5e4e3] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--color-hairline-soft)] bg-[var(--color-canvas)] px-5 py-4 flex flex-col gap-1.5"
        >
          {PAGE_LINKS.map((link) => {
            const isActive = currentPage === link.id
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-2.5 rounded-[15px] text-[15.5px] transition-colors no-underline ${
                  isActive
                    ? link.activeClass
                    : 'font-medium text-[var(--color-ink)] hover:bg-[var(--color-fill-subtle)]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}
