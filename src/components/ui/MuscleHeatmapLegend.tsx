import { Activity } from 'lucide-react'
import { useStore } from '@/store/useStore'

export default function MuscleHeatmapLegend() {
  const currentStroke = useStore((s) => s.currentStroke)
  const showMuscleHeatmap = useStore((s) => s.showMuscleHeatmap)
  const setShowMuscleHeatmap = useStore((s) => s.setShowMuscleHeatmap)

  if (currentStroke !== 'freestyle') return null

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50">
      <div className="bg-[rgba(10,22,40,0.92)] backdrop-blur-xl rounded-2xl border border-white/12 p-4 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          <Activity size={12} className="text-[#00D4FF]" />
          <span className="font-tech text-[9px] text-white/50 tracking-wider">肌力热力图</span>
        </div>

        {showMuscleHeatmap && (
          <>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[9px] text-red-400 font-tech">高发力</span>
              <div
                className="w-3 h-24 rounded-full overflow-hidden"
                style={{
                  background: 'linear-gradient(to top, #5A9BD4, #FF8866, #FF2222)',
                }}
              />
              <span className="text-[9px] text-[#88CCFF] font-tech">低发力</span>
            </div>

            <div className="w-full h-px bg-white/10" />

            <div className="space-y-1.5 text-center">
              <div className="flex items-center gap-1.5 justify-center">
                <div className="w-2 h-2 rounded-full bg-red-400/60" />
                <p className="text-[9px] text-white/50">肱三头肌</p>
              </div>
              <div className="flex items-center gap-1.5 justify-center">
                <div className="w-2 h-2 rounded-full bg-red-400/60" />
                <p className="text-[9px] text-white/50">背阔肌</p>
              </div>
            </div>
          </>
        )}

        <button
          onClick={() => setShowMuscleHeatmap(!showMuscleHeatmap)}
          className={`
            w-full py-1.5 rounded-lg font-tech text-[9px] tracking-wider transition-all
            ${showMuscleHeatmap
              ? 'bg-[#00D4FF]/15 text-[#00D4FF] border border-[#00D4FF]/20'
              : 'bg-white/5 text-white/40 hover:text-white/60 border border-white/5'
            }
          `}
        >
          {showMuscleHeatmap ? '关闭热力图' : '开启热力图'}
        </button>
      </div>
    </div>
  )
}
