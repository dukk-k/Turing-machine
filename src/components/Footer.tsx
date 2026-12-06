import { Play } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Why It Matters', href: '#importance' },
  { label: 'Simulator', href: '#simulator' },
  { label: 'Decidability', href: '#decidability' },
  { label: 'Turing Test', href: '#turing-test' },
]

export function Footer() {
  return (
    <footer className="bg-[var(--color-canvas-peach)] border-t border-[var(--color-hairline)]">
      {/* Closing CTA Band */}
      <div className="max-w-[1088px] mx-auto px-5 sm:px-8 pt-16 pb-14 text-center border-b border-[var(--color-hairline)]">
        <h2 className="font-display font-semibold text-[34px] sm:text-[44px] leading-[1.15] sm:leading-[50.6px] tracking-[-0.44px] text-[var(--color-ink)] mb-4 max-w-[640px] mx-auto">
          Ready to see computation in motion?
        </h2>
        <p className="text-[18px] leading-[31.5px] text-[var(--color-ink-muted)] mb-8 max-w-[520px] mx-auto">
          Step through tape transitions, test decidability, and challenge the Imitation Game
          yourself.
        </p>
        <a href="#simulator" className="btn-primary-tactile">
          <Play className="w-5 h-5 fill-current" />
          <span>Open Turing Simulator</span>
        </a>
      </div>

      {/* Links & Attribution */}
      <div className="max-w-[1088px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-[6px] bg-[var(--color-primary)] text-white flex items-center justify-center font-mono-code text-xs font-semibold"
          >
            TM
          </span>
          <span className="font-display font-semibold text-[18px] text-[var(--color-ink)]">
            TuringMachine
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15.5px] font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-[14.5px] font-medium text-[var(--color-ink-muted)] text-center sm:text-right">
          Inspired by Alan Turing (1936, 1950)
        </p>
      </div>
    </footer>
  )
}
