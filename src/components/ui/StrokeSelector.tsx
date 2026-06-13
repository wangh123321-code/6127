import { useStore, STROKE_NAMES, type StrokeType } from '@/store/useStore'

const STROKES: StrokeType[] = ['freestyle', 'breaststroke', 'butterfly', 'backstroke']

const STROKE_ICONS: Record<StrokeType, string> = {
  freestyle: 'M4 12c2-3 4-3 6 0s4 3 6 0',
  breaststroke: 'M4 12c1-2 3-2 4 0s3 2 4 0M4 17c1-2 3-2 4 0',
  butterfly: 'M4 12c2-4 4-4 6 0s4 4 6 0M4 6c2-3 4-3 6 0',
  backstroke: 'M4 12c2 3 4 3 6 0s4-3 6 0',
}

export default function StrokeSelector() {
  const currentStroke = useStore((s) => s.currentStroke)
  const setCurrentStroke = useStore((s) => s.setCurrentStroke)

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex gap-2 bg-[rgba(10,22,40,0.85)] backdrop-blur-md rounded-2xl border border-white/10 p-1.5">
        {STROKES.map((stroke) => {
          const active = stroke === currentStroke
          return (
            <button
              key={stroke}
              onClick={() => setCurrentStroke(stroke)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-xl font-tech text-xs tracking-wider
                transition-all duration-300
                ${active
                  ? 'bg-[#00D4FF]/15 text-[#00D4FF] shadow-[0_0_16px_rgba(0,212,255,0.25)] border border-[#00D4FF]/30'
                  : 'text-white/50 hover:text-white/80 hover:bg-white/5 border border-transparent'
                }
              `}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d={STROKE_ICONS[stroke]} />
              </svg>
              {STROKE_NAMES[stroke]}
            </button>
          )
        })}
      </div>
    </div>
  )
}
