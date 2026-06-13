import { X, AlertTriangle, Lightbulb } from 'lucide-react'
import { useStore } from '@/store/useStore'

export default function TipPanel() {
  const selectedKeyNode = useStore((s) => s.selectedKeyNode)
  const setSelectedKeyNode = useStore((s) => s.setSelectedKeyNode)

  if (!selectedKeyNode) return null

  return (
    <div className="fixed left-20 top-1/2 -translate-y-1/2 z-50 w-72 animate-[slideIn_0.3s_ease-out]">
      <div className="bg-[rgba(10,22,40,0.92)] backdrop-blur-xl rounded-2xl border border-white/12 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#00D4FF]/15 flex items-center justify-center">
              <Lightbulb size={12} className="text-[#00D4FF]" />
            </div>
            <h3 className="font-tech text-sm font-semibold text-[#00D4FF]">
              {selectedKeyNode.label}
            </h3>
          </div>
          <button
            onClick={() => setSelectedKeyNode(null)}
            className="text-white/30 hover:text-white/70 transition-colors p-1 rounded-md hover:bg-white/5"
          >
            <X size={14} />
          </button>
        </div>

        <div className="mb-4 pl-2 border-l-2 border-[#00D4FF]/30">
          <p className="text-sm text-white/85 leading-relaxed pl-3">
            {selectedKeyNode.tips}
          </p>
        </div>

        {selectedKeyNode.commonErrors.length > 0 && (
          <div className="bg-red-500/5 rounded-xl p-3 border border-red-400/10">
            <div className="flex items-center gap-1.5 mb-2.5">
              <AlertTriangle size={12} className="text-red-400" />
              <span className="font-tech text-[10px] text-red-400 tracking-wider">常见错误</span>
            </div>
            <ul className="space-y-2">
              {selectedKeyNode.commonErrors.map((err, i) => (
                <li
                  key={i}
                  className="text-xs text-red-300/80 pl-3 border-l-2 border-red-400/40 leading-relaxed"
                >
                  {err}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
