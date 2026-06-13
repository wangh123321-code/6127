import { useStore, type BreaststrokeMode } from '@/store/useStore'

const OPTIONS: { id: BreaststrokeMode; label: string; desc: string }[] = [
  { id: 'correct', label: '正确动作', desc: '标准蛙泳动作' },
  { id: 'error', label: '常见错误', desc: '对比错误动作' },
]

export default function BreaststrokeToggle() {
  const currentStroke = useStore((s) => s.currentStroke)
  const breaststrokeMode = useStore((s) => s.breaststrokeMode)
  const setBreaststrokeMode = useStore((s) => s.setBreaststrokeMode)

  if (currentStroke !== 'breaststroke') return null

  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50">
      <div className="flex bg-[rgba(10,22,40,0.92)] backdrop-blur-xl rounded-xl border border-white/10 p-1">
        {OPTIONS.map(({ id, label }) => {
          const active = breaststrokeMode === id
          return (
            <button
              key={id}
              onClick={() => setBreaststrokeMode(id)}
              className={`
                flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-tech text-[10px] tracking-wider transition-all duration-200
                ${active
                  ? id === 'error'
                    ? 'bg-red-500/15 text-red-400 border border-red-400/20'
                    : 'bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/20'
                  : 'text-white/40 hover:text-white/60 border border-transparent'
                }
              `}
            >
              {id === 'error' && active && (
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              )}
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
