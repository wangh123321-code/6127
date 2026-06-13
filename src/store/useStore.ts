import { create } from 'zustand'
import * as THREE from 'three'

export type StrokeType = 'freestyle' | 'breaststroke' | 'butterfly' | 'backstroke'
export type CameraPreset = 'front' | 'side' | 'top' | 'free'
export type BreaststrokeMode = 'correct' | 'error'

export interface KeyNode {
  frame: number
  label: string
  tips: string
  commonErrors: string[]
}

interface AppStore {
  currentStroke: StrokeType
  currentFrame: number
  isPlaying: boolean
  playbackSpeed: number
  showMuscleHeatmap: boolean
  breaststrokeMode: BreaststrokeMode
  cameraPreset: CameraPreset
  modelQuality: 'low' | 'high'
  selectedKeyNode: KeyNode | null
  highModelLoaded: boolean
  skeleton: Map<string, THREE.Bone> | null

  setCurrentStroke: (stroke: StrokeType) => void
  setCurrentFrame: (frame: number) => void
  setIsPlaying: (playing: boolean) => void
  togglePlay: () => void
  nextFrame: () => void
  prevFrame: () => void
  setShowMuscleHeatmap: (show: boolean) => void
  setBreaststrokeMode: (mode: BreaststrokeMode) => void
  setCameraPreset: (preset: CameraPreset) => void
  setModelQuality: (quality: 'low' | 'high') => void
  setSelectedKeyNode: (node: KeyNode | null) => void
  setHighModelLoaded: (loaded: boolean) => void
  setSkeleton: (skeleton: Map<string, THREE.Bone> | null) => void
}

export const useStore = create<AppStore>((set, get) => ({
  currentStroke: 'freestyle',
  currentFrame: 0,
  isPlaying: true,
  playbackSpeed: 1,
  showMuscleHeatmap: true,
  breaststrokeMode: 'correct',
  cameraPreset: 'side',
  modelQuality: 'low',
  selectedKeyNode: null,
  highModelLoaded: false,
  skeleton: null,

  setCurrentStroke: (stroke) => set({ currentStroke: stroke, currentFrame: 0, selectedKeyNode: null }),
  setCurrentFrame: (frame) => set({ currentFrame: frame }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  togglePlay: () => set((s) => ({ isPlaying: !s.isPlaying })),
  nextFrame: () => {
    const s = get()
    const total = STROKE_TOTAL_FRAMES[s.currentStroke]
    set({ currentFrame: (s.currentFrame + 1) % total })
  },
  prevFrame: () => {
    const s = get()
    const total = STROKE_TOTAL_FRAMES[s.currentStroke]
    set({ currentFrame: (s.currentFrame - 1 + total) % total })
  },
  setShowMuscleHeatmap: (show) => set({ showMuscleHeatmap: show }),
  setBreaststrokeMode: (mode) => set({ breaststrokeMode: mode }),
  setCameraPreset: (preset) => set({ cameraPreset: preset }),
  setModelQuality: (quality) => set({ modelQuality: quality }),
  setSelectedKeyNode: (node) => set({ selectedKeyNode: node }),
  setHighModelLoaded: (loaded) => set({ highModelLoaded: loaded }),
  setSkeleton: (skeleton) => set({ skeleton }),
}))

export const STROKE_TOTAL_FRAMES: Record<StrokeType, number> = {
  freestyle: 120,
  breaststroke: 120,
  butterfly: 120,
  backstroke: 120,
}

export const STROKE_NAMES: Record<StrokeType, string> = {
  freestyle: '自由泳',
  breaststroke: '蛙泳',
  butterfly: '蝶泳',
  backstroke: '仰泳',
}
