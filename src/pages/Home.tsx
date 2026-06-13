import { Suspense } from 'react'
import SwimScene3D from '@/components/swimmer/SwimScene3D'
import StrokeSelector from '@/components/ui/StrokeSelector'
import TimelineController from '@/components/ui/TimelineController'
import TipPanel from '@/components/ui/TipPanel'
import ViewPresetButtons from '@/components/ui/ViewPresetButtons'
import BreaststrokeToggle from '@/components/ui/BreaststrokeToggle'
import LoadingIndicator from '@/components/ui/LoadingIndicator'
import MuscleHeatmapLegend from '@/components/ui/MuscleHeatmapLegend'

export default function Home() {
  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0A1628]">
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-2 border-[#00D4FF]/30 border-t-[#00D4FF] rounded-full animate-spin" />
              <div className="font-tech text-[#00D4FF] text-sm tracking-widest animate-pulse">
                初始化3D场景...
              </div>
            </div>
          </div>
        }
      >
        <SwimScene3D />
      </Suspense>

      <header className="fixed top-0 left-0 right-0 z-30 pointer-events-none">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3 pointer-events-auto">
            <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/10 border border-[#00D4FF]/30 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00D4FF" strokeWidth="2">
                <path d="M2 12c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0" />
                <path d="M2 17c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 3.5 2 5 0" />
              </svg>
            </div>
            <div>
              <h1 className="font-tech text-sm text-[#00D4FF] tracking-wider leading-tight">
                泳姿3D动作演示
              </h1>
              <p className="text-[10px] text-white/40 font-light">Swimming Stroke Visualizer</p>
            </div>
          </div>
        </div>
      </header>

      <StrokeSelector />
      <TimelineController />
      <TipPanel />
      <ViewPresetButtons />
      <BreaststrokeToggle />
      <LoadingIndicator />
      <MuscleHeatmapLegend />
    </div>
  )
}
