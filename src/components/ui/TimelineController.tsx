import { useCallback, useRef, useState } from 'react'
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react'
import { useStore, STROKE_TOTAL_FRAMES } from '@/store/useStore'
import { STROKE_ANIMATIONS } from '@/data/strokes'

const PHASE_COLORS = [
  'bg-[#00D4FF]',
  'bg-[#FF8C00]',
  'bg-[#A855F7]',
  'bg-[#22C55E]',
  'bg-[#F43F5E]',
  'bg-[#EAB308]',
]

export default function TimelineController() {
  const currentStroke = useStore((s) => s.currentStroke)
  const currentFrame = useStore((s) => s.currentFrame)
  const isPlaying = useStore((s) => s.isPlaying)
  const setCurrentFrame = useStore((s) => s.setCurrentFrame)
  const setIsPlaying = useStore((s) => s.setIsPlaying)
  const togglePlay = useStore((s) => s.togglePlay)
  const prevFrame = useStore((s) => s.prevFrame)
  const nextFrame = useStore((s) => s.nextFrame)
  const setSelectedKeyNode = useStore((s) => s.setSelectedKeyNode)

  const totalFrames = STROKE_TOTAL_FRAMES[currentStroke]
  const keyNodes = STROKE_ANIMATIONS[currentStroke].keyNodes
  const progress = currentFrame / (totalFrames - 1)

  const trackRef = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)

  const calcFrame = useCallback(
    (clientY: number) => {
      if (!trackRef.current) return 0
      const rect = trackRef.current.getBoundingClientRect()
      const pct = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
      return Math.round(pct * (totalFrames - 1))
    },
    [totalFrames]
  )

  const handlePointerDown = (e: React.PointerEvent) => {
    setDragging(true)
    setIsPlaying(false)
    const frame = calcFrame(e.clientY)
    setCurrentFrame(frame)
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return
    const frame = calcFrame(e.clientY)
    setCurrentFrame(frame)
  }

  const handlePointerUp = () => {
    setDragging(false)
  }

  const handleKeyNodeClick = (idx: number) => {
    const node = keyNodes[idx]
    setCurrentFrame(node.frame)
    setSelectedKeyNode(node)
  }

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-3">
      <button
        onClick={togglePlay}
        className="w-10 h-10 flex items-center justify-center rounded-full bg-[rgba(10,22,40,0.85)] backdrop-blur-md border border-white/20 text-[#00D4FF] hover:shadow-[0_0_10px_rgba(0,212,255,0.5)] transition-all"
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>

      <button
        onClick={prevFrame}
        className="w-8 h-8 flex items-center justify-center rounded-full bg-[rgba(10,22,40,0.85)] backdrop-blur-md border border-white/20 text-white/70 hover:text-white transition-colors"
      >
        <ChevronLeft size={16} />
      </button>

      <div
        ref={trackRef}
        className="relative w-3 rounded-full bg-white/10 cursor-pointer"
        style={{ height: '70vh' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div
          className="absolute left-0 right-0 top-0 rounded-full bg-[#00D4FF]/30"
          style={{ height: `${progress * 100}%` }}
        />

        {keyNodes.map((node, idx) => {
          const nodePct = node.frame / (totalFrames - 1)
          const colorClass = PHASE_COLORS[idx % PHASE_COLORS.length]
          return (
            <div
              key={idx}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 group"
              style={{ top: `${nodePct * 100}%` }}
            >
              <button
                className={`w-3 h-3 rounded-full ${colorClass} border border-white/40 hover:scale-150 transition-transform`}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  handleKeyNodeClick(idx)
                }}
                onPointerDown={(e) => {
                  e.stopPropagation()
                }}
                title={node.label}
              />
              <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                <span className="font-mono text-[10px] text-white bg-[rgba(10,22,40,0.95)] px-2 py-1 rounded border border-white/20">
                  {node.label}
                </span>
              </div>
            </div>
          )
        })}

        <div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#00D4FF] border-2 border-white shadow-[0_0_8px_rgba(0,212,255,0.6)] z-20 pointer-events-none"
          style={{ top: `${progress * 100}%` }}
        />
      </div>

      <button
        onClick={nextFrame}
        className="w-8 h-8 flex items-center justify-center rounded-full bg-[rgba(10,22,40,0.85)] backdrop-blur-md border border-white/20 text-white/70 hover:text-white transition-colors"
      >
        <ChevronRight size={16} />
      </button>

      <div className="font-mono text-xs text-[#00D4FF] bg-[rgba(10,22,40,0.85)] backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
        {currentFrame} / {totalFrames - 1}
      </div>
    </div>
  )
}
