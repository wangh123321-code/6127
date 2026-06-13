import { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useStore, type CameraPreset } from '@/store/useStore'

const PRESET_POSITIONS: Record<CameraPreset, [number, number, number]> = {
  front: [0, 0.8, 3.5],
  side: [3.5, 0.8, 0],
  top: [0, 4.5, 0.01],
  free: [3.5, 0.8, 0],
}

export default function CameraController() {
  const cameraPreset = useStore((s) => s.cameraPreset)
  const controlsRef = useRef<any>(null)
  const { camera } = useThree()
  const targetPos = useRef(new THREE.Vector3(...PRESET_POSITIONS[cameraPreset]))
  const targetLookAt = useRef(new THREE.Vector3(0, 0.8, 0))
  const isAnimating = useRef(false)

  useEffect(() => {
    const pos = PRESET_POSITIONS[cameraPreset]
    targetPos.current.set(...pos)
    isAnimating.current = true
    if (cameraPreset !== 'free') {
      useStore.setState({ cameraPreset: cameraPreset })
    }
  }, [cameraPreset])

  useFrame(() => {
    if (isAnimating.current) {
      camera.position.lerp(targetPos.current, 0.06)
      if (controlsRef.current) {
        controlsRef.current.target.lerp(targetLookAt.current, 0.06)
        controlsRef.current.update()
      }
      if (camera.position.distanceTo(targetPos.current) < 0.02) {
        isAnimating.current = false
      }
    }
  })

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.08}
      target={[0, 0.8, 0]}
      minDistance={1.5}
      maxDistance={8}
      onStart={() => {
        const preset = useStore.getState().cameraPreset
        if (preset !== 'free') {
          useStore.setState({ cameraPreset: 'free' })
        }
      }}
    />
  )
}
