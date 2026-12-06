import { useRef, useState } from 'react'
import { ArrowRight, Film, Play } from 'lucide-react'

const TAKEAWAYS = [
  {
    label: 'Infinite Tape & Symbols',
    detail: 'How cells store 0, 1, and blank markers.',
    tintClass: 'bg-[var(--color-tint-peach)]',
  },
  {
    label: 'Read / Write Head',
    detail: 'Reading, overwriting, and stepping L or R.',
    tintClass: 'bg-[var(--color-tint-mint)]',
  },
  {
    label: 'State & Rule Table',
    detail: 'How finite rules drive arbitrary computation.',
    tintClass: 'bg-[var(--color-tint-butter)]',
  },
]

export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const videoSrc = `${import.meta.env.BASE_URL}turing_machine_medium.mp4`

  const handlePlayOverlay = () => {
    setHasStarted(true)
    if (videoRef.current) {
      void videoRef.current.play()
    }
  }

  return (
    <section
      id="video"
      className="py-20 sm:py-28 border-t border-[var(--color-hairline-soft)] bg-[var(--color-canvas)]"
    >
      <div className="max-w-[1088px] mx-auto px-5 sm:px-8">
        {/* Header Row + Handwritten Note */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[680px]">
            <p className="text-[17px] font-bold leading-[23.8px] tracking-[0.17px] text-[var(--color-orange)] mb-3">
              Video Explanation
            </p>
            <h2 className="font-display font-semibold text-[32px] sm:text-[38px] leading-[1.25] sm:leading-[48.64px] tracking-[-0.19px] text-[var(--color-ink)] mb-4">
              See a Turing Machine in action.
            </h2>
            <p className="text-[18px] leading-[31.5px] tracking-[0.09px] text-[var(--color-ink-muted)]">
              Watch this visual walkthrough to see how the tape, read/write head, state register,
              and transition rules work together step by step before trying the live simulator.
            </p>
          </div>

          <div className="flex items-center gap-2 lg:pb-2 self-start lg:self-end">
            <span className="font-note text-[19px] leading-[30.4px] tracking-[0.19px] text-[var(--color-ink-muted)] -rotate-2">
              Watch the walkthrough!
            </span>
            <svg
              aria-hidden="true"
              width="28"
              height="24"
              viewBox="0 0 28 24"
              fill="none"
              className="text-[var(--color-orange)] translate-y-1 shrink-0"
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
        </div>

        {/* DESIGN.md media-frame: white 15px frame edged by soft hairline */}
        <div className="bg-[var(--color-surface)] border border-[var(--color-hairline-soft)] rounded-[15px] p-3 sm:p-5 shadow-[0_1px_0_rgba(37,34,30,0.04)] mb-8">
          <div className="flex items-center justify-between px-2 pb-3 mb-3 border-b border-[var(--color-hairline-soft)]">
            <div className="flex items-center gap-2 text-[14.5px] font-medium text-[var(--color-ink)]">
              <Film className="w-4 h-4 text-[var(--color-orange)]" />
              <span>Turing Machine Visual Explanation</span>
            </div>
            <span className="px-2.5 py-0.5 rounded-[6px] bg-[var(--color-tag-orange)] text-[var(--color-orange)] text-[12px] font-bold tracking-[0.8px] uppercase">
              HD Video
            </span>
          </div>

          <div className="relative rounded-[10px] overflow-hidden bg-[var(--color-surface-idle)] aspect-video">
            <video
              ref={videoRef}
              src={videoSrc}
              controls={hasStarted}
              playsInline
              preload="metadata"
              onPlay={() => setHasStarted(true)}
              className="w-full h-full object-contain bg-[#1c1917]"
            >
              Your browser does not support the HTML5 video tag.
            </video>

            {/* DESIGN.md button-play overlay before playback starts */}
            {!hasStarted && (
              <div className="absolute inset-0 flex items-center justify-center bg-[rgba(37,34,30,0.16)] transition-opacity">
                <button
                  type="button"
                  onClick={handlePlayOverlay}
                  className="inline-flex items-center justify-center gap-2.5 h-[64px] px-[27px] rounded-[15px] bg-[var(--color-surface-play)]/95 hover:bg-[var(--color-surface-play)] text-white text-[15.5px] font-semibold tracking-[0.16px] shadow-[0_14px_19px_-9px_rgba(37,34,30,0.35),0_10px_48px_rgba(37,34,30,0.22)] transition-transform hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Play Video</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Key Takeaways + Jump to Simulator Link */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {TAKEAWAYS.map((item) => (
            <div
              key={item.label}
              className={`${item.tintClass} rounded-[15px] px-5 py-4`}
            >
              <p className="text-[15.5px] font-semibold text-[var(--color-ink)] mb-1">
                {item.label}
              </p>
              <p className="text-[14.5px] font-medium leading-[21.75px] text-[var(--color-ink-muted)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <a
            href="#simulator"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[8px] text-[15.5px] font-medium text-[var(--color-link-blue)] hover:bg-[var(--color-fill-subtle)] transition-colors no-underline"
          >
            <span>Try it yourself in the simulator</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
