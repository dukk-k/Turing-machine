import { ArrowDown, Cpu, GitBranch, Play, Sparkles } from 'lucide-react'

const TOPIC_PILLS = [
  {
    label: 'Why It Matters',
    href: '#importance',
    bgClass: 'bg-[var(--color-tint-peach)]',
    dotColor: 'var(--color-coral)',
  },
  {
    label: 'Live Simulator',
    href: '#simulator',
    bgClass: 'bg-[var(--color-tint-mint)]',
    dotColor: 'var(--color-teal)',
  },
  {
    label: 'Decidability',
    href: '#decidability',
    bgClass: 'bg-[var(--color-tint-butter)]',
    dotColor: 'var(--color-sage)',
  },
  {
    label: 'The Turing Test',
    href: '#turing-test',
    bgClass: 'bg-[var(--color-surface-idle)]',
    dotColor: 'var(--color-primary)',
  },
]

export function Hero() {
  return (
    <section className="pt-14 pb-20 sm:pt-20 sm:pb-28 bg-[var(--color-canvas)]">
      <div className="max-w-[1088px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Intro Copy + Tactile CTA */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[6px] bg-[var(--color-tag-orange)] text-[var(--color-orange)] text-[12px] font-bold tracking-[1.2px] uppercase mb-6">
              <span>Alan Turing · 1936</span>
            </div>

            <h1 className="font-display font-semibold text-[40px] sm:text-[55px] leading-[1.15] sm:leading-[63.25px] tracking-[-0.55px] text-[var(--color-ink)] mb-6">
              The simple machine that defined computation.
            </h1>

            <p className="text-[18px] sm:text-[20.5px] font-normal sm:leading-[32.8px] leading-[1.6] text-[var(--color-ink-muted)] mb-9 max-w-[560px]">
              In 1936, Alan Turing imagined an abstract device with an infinite paper tape and a
              table of rules. That thought experiment became the theoretical backbone of Computer
              Science—defining what every modern computer can, and cannot, solve.
            </p>

            <div className="flex flex-wrap items-center gap-5 mb-10">
              <a href="#simulator" className="btn-primary-tactile">
                <Play className="w-5 h-5 fill-current" />
                <span>Launch Simulator</span>
              </a>

              <a
                href="#importance"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-[8px] text-[15.5px] font-medium text-[var(--color-link-blue)] hover:bg-[var(--color-fill-subtle)] transition-colors no-underline"
              >
                <span>Read the theory</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            {/* Quick-jump pills to the 4 core topics */}
            <div className="flex flex-wrap gap-2.5">
              {TOPIC_PILLS.map((pill) => (
                <a
                  key={pill.href}
                  href={pill.href}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[15px] text-[14.5px] font-semibold text-[var(--color-ink)] ${pill.bgClass} hover:brightness-[0.97] transition-all no-underline`}
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: pill.dotColor }}
                  />
                  <span>{pill.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Handwritten Note + Framed Tape Preview */}
          <div className="lg:col-span-5 relative">
            <div className="flex items-center justify-end gap-2 mb-3 pr-3">
              <span className="font-note text-[19px] leading-[30.4px] tracking-[0.19px] text-[var(--color-ink-muted)] -rotate-2">
                Take a peek!
              </span>
              <svg
                aria-hidden="true"
                width="28"
                height="24"
                viewBox="0 0 28 24"
                fill="none"
                className="text-[var(--color-coral)] translate-y-1"
              >
                <path
                  d="M4 4C12 4 19 9 22 19M22 19L16 16M22 19L25 13"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="bg-[var(--color-surface)] border border-[var(--color-hairline-soft)] rounded-[15px] p-6 shadow-[0_1px_0_rgba(37,34,30,0.04)]">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[var(--color-teal)]" />
                  <span className="text-[13px] font-semibold text-[var(--color-ink)]">
                    Tape &amp; Head Preview
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-[6px] bg-[var(--color-tag-sage)] text-[var(--color-tag-sage-ink)] text-[12px] font-medium">
                  State: q1
                </span>
              </div>

              {/* Mini Tape Illustration */}
              <div className="flex justify-center mb-2">
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.8px] text-[var(--color-primary)] mb-1">
                    R/W Head
                  </span>
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[var(--color-primary)]" />
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1.5 mb-5">
                {['_', '1', '0', '1', '1', '0', '_'].map((cell, idx) => {
                  const isActive = idx === 3
                  return (
                    <div
                      key={idx}
                      className={`h-11 rounded-[8px] flex items-center justify-center font-mono-code text-[15px] font-semibold border ${
                        isActive
                          ? 'bg-[var(--color-tint-peach)] border-[var(--color-primary)] text-[var(--color-ink)]'
                          : 'bg-[var(--color-surface-idle)] border-[var(--color-hairline-soft)] text-[var(--color-ink-muted)]'
                      }`}
                    >
                      {cell}
                    </div>
                  )
                })}
              </div>

              {/* Mini Transition Rule */}
              <div className="rounded-[10px] bg-[var(--color-canvas-peach)] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[13px] text-[var(--color-ink)]">
                  <GitBranch className="w-4 h-4 text-[var(--color-coral)] shrink-0" />
                  <span className="font-mono-code">δ(q1, 1) → (q1, 0, R)</span>
                </div>
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--color-ink-muted)]">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--color-orange)]" />
                  Step 4
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
