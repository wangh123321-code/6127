import { useStore, type CameraPreset } from '@/store/useStore'

const PRESETS: { id: CameraPreset; label: string; icon: JSX.Element }[] = [
  {
    id: 'front',
    label: '正面',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    id: 'side',
    label: '侧面',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4" />
      </svg>
    ),
  },
  {
    id: 'top',
    label: '俯视',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4v5M12 15v5" />
      </svg>
    ),
  },
]

export default function ViewPresetButtons() {
  const cameraPreset = useStore((s) => s.cameraPreset)
  const setCameraPreset = useStore((s) => s.setCameraPreset)

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-2">
      <div className="bg-[rgba(10,22,40,0.85)] backdrop-blur-md rounded-xl border border-white/10 p-1.5 flex flex-col gap-1">
        {PRESETS.map(({ id, label, icon }) => {
          const active = cameraPreset === id
          return (
            <button
              key={id}
              onClick={() => setCameraPreset(id)}
              title={label}
              className={`
                w-9 h-9 flex items-center justify-center rounded-lg
                transition-all duration-200 group relative
                ${active
                  ? 'bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/30'
                  : 'text-white/40 hover:text-white/70 hover:bg-white/5 border border-transparent'
                }
              `}
            >
              {icon}
              <span className="absolute right-full mr-2 px-2 py-1 rounded-md bg-[rgba(10,22,40,0.95)] text-[10px] text-white/70 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
                {label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
