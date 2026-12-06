import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Why It Matters', href: '#importance' },
  { label: 'Video', href: '#video' },
  { label: 'Simulator', href: '#simulator' },
  { label: 'Decidability', href: '#decidability' },
  { label: 'Turing Test', href: '#turing-test' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-canvas)] border-b border-[var(--color-hairline-soft)]">
      <div className="max-w-[1088px] mx-auto px-5 sm:px-8 h-[88px] flex items-center justify-between gap-4">
        {/* Left: Logo + Hairline Divider + Nav Links */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="flex items-center gap-2.5 text-[var(--color-ink)] no-underline shrink-0"
          >
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-[8px] bg-[var(--color-primary)] text-white flex items-center justify-center font-mono-code text-sm font-semibold shadow-[0_2px_0_0_var(--color-primary-lip)]"
            >
              TM
            </span>
            <span className="font-display font-semibold text-[21px] tracking-[-0.3px] text-[var(--color-ink)]">
              TuringMachine
            </span>
          </a>

          <span
            aria-hidden="true"
            className="hidden md:inline-block w-px h-6 bg-[var(--color-hairline)]"
          />

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-[8px] text-[15.5px] font-medium leading-[20.93px] tracking-[0.16px] text-[var(--color-ink)] hover:bg-[var(--color-fill-subtle)] transition-colors no-underline"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Compact Red CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a href="#simulator" className="btn-primary-sm shrink-0">
            Try Simulator
          </a>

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
          className="md:hidden border-t border-[var(--color-hairline-soft)] bg-[var(--color-canvas)] px-5 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-[8px] text-[15.5px] font-medium text-[var(--color-ink)] hover:bg-[var(--color-fill-subtle)] transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
