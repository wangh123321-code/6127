import { useStore } from '@/store/useStore'

export default function LoadingIndicator() {
  const highModelLoaded = useStore((s) => s.highModelLoaded)

  if (highModelLoaded) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 transition-opacity duration-700">
      <div className="bg-[rgba(10,22,40,0.92)] backdrop-blur-xl px-6 py-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse" />
          <span className="font-tech text-[10px] text-[#00D4FF]/80 tracking-wider">加载高精度模型...</span>
        </div>
        <div className="w-full h-0.5 rounded-full bg-white/5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#00D4FF]/60 via-[#00D4FF] to-[#00D4FF]/60"
            style={{
              animation: 'loading 2s ease-in-out infinite',
              backgroundSize: '200% 100%',
            }}
          />
        </div>
      </div>
    </div>
  )
}
