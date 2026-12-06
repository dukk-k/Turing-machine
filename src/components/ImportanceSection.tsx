import { Cpu, Infinity as InfinityIcon, Layers, ShieldAlert } from 'lucide-react'

const PILLARS = [
  {
    number: '01',
    title: 'Foundation of Modern Computers',
    description:
      'Every CPU, memory register, and instruction cycle is a physical realization of Turing’s stored-program concept—data and instructions living together on one medium.',
    icon: Cpu,
    tintClass: 'bg-[var(--color-tint-peach)]',
    iconColor: 'var(--color-coral)',
  },
  {
    number: '02',
    title: 'Church–Turing Thesis',
    description:
      'Any function that can be computed by an algorithm—whether in Python, C++, lambda calculus, or silicon—can be computed by a Turing Machine.',
    icon: InfinityIcon,
    tintClass: 'bg-[var(--color-tint-mint)]',
    iconColor: 'var(--color-teal)',
  },
  {
    number: '03',
    title: 'Turing Completeness',
    description:
      'A programming language or system is Turing complete if it can simulate any single-taped Turing Machine, giving it universal computational power.',
    icon: Layers,
    tintClass: 'bg-[var(--color-tint-butter)]',
    iconColor: 'var(--color-orange)',
  },
  {
    number: '04',
    title: 'Limits of Computation',
    description:
      'Turing proved that some problems are fundamentally unsolvable by any algorithm—establishing hard mathematical boundaries like the Halting Problem.',
    icon: ShieldAlert,
    tintClass: 'bg-[var(--color-tag-sage)]',
    iconColor: 'var(--color-tag-sage-ink)',
  },
]

export function ImportanceSection() {
  return (
    <section id="importance" className="py-20 sm:py-28 border-t border-[var(--color-hairline-soft)]">
      <div className="max-w-[1088px] mx-auto px-5 sm:px-8">
        {/* Section Header + Definition */}
        <div className="max-w-[720px] mb-12">
          <p className="text-[17px] font-bold leading-[23.8px] tracking-[0.17px] text-[var(--color-coral)] mb-3">
            Why It Matters
          </p>
          <h2 className="font-display font-semibold text-[32px] sm:text-[38px] leading-[1.25] sm:leading-[48.64px] tracking-[-0.19px] text-[var(--color-ink)] mb-5">
            What is a Turing Machine, and why does it still rule Computer Science?
          </h2>
          <p className="text-[18px] leading-[31.5px] tracking-[0.09px] text-[var(--color-ink-muted)]">
            A <strong className="font-semibold text-[var(--color-ink)]">Turing Machine</strong> is
            not a physical gadget—it is an abstract mathematical model of computation. It reads
            and writes symbols along an infinite tape, one cell at a time, following a finite rule
            table that tells it what to write, which direction to move, and which state to enter
            next.
          </p>
        </div>

        {/* 4 White Hairline Cards (10px corners) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article key={pillar.number} className="card-hairline p-6 sm:p-7 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-11 h-11 rounded-[10px] ${pillar.tintClass} flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5" style={{ color: pillar.iconColor }} />
                  </div>
                  <span className="font-mono-code text-[12px] font-semibold text-[var(--color-ink-muted)]">
                    {pillar.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-[22px] leading-[28.16px] text-[var(--color-ink)] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[16px] font-medium leading-[25.6px] tracking-[0.16px] text-[var(--color-ink-muted)]">
                    {pillar.description}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        {/* Alan Turing Quote in Zilla Slab Italic */}
        <blockquote className="max-w-[780px] mx-auto text-center px-4 py-6 border-t border-b border-[var(--color-hairline-soft)]">
          <p className="font-quote text-[20px] sm:text-[22px] leading-[36px] sm:leading-[39.6px] text-[var(--color-ink)] mb-3">
            “We can only see a short distance ahead, but we can see plenty there that needs to be
            done.”
          </p>
          <footer className="text-[14.5px] font-medium tracking-[0.18px] text-[var(--color-ink-muted)]">
            — Alan M. Turing, <em>Computing Machinery and Intelligence</em> (1950)
          </footer>
        </blockquote>
      </div>
    </section>
  )
}
