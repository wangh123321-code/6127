import { Canvas, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import CameraController from './CameraController'
import HumanModel from './HumanModel'
import WaterEnvironment from './WaterEnvironment'
import ErrorArrows from './ErrorArrows'

function PerformanceOptimizer() {
  const { scene, gl } = useThree()
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.frustumCulled = true
      }
    })

    gl.info.autoReset = true
  }, [scene, gl])

  return null
}

export default function SwimScene3D() {
  const isLowEndDevice = typeof navigator !== 'undefined' && 
    (navigator.hardwareConcurrency || 4) <= 4

  return (
    <Canvas
      camera={{ position: [3.5, 0.8, 0], fov: 50, near: 0.1, far: 100 }}
      gl={{
        antialias: !isLowEndDevice,
        powerPreference: 'default',
        alpha: false,
        preserveDrawingBuffer: false,
      }}
      dpr={[1, isLowEndDevice ? 1 : 1.25]}
      style={{ background: 'linear-gradient(180deg, #0A1628 0%, #0D2847 40%, #0A1628 100%)' }}
      frameloop="always"
      performance={{ min: 0.5 }}
    >
      <PerformanceOptimizer />

      <color attach="background" args={['#0A1628']} />
      <fog attach="fog" args={['#0A1628', 6, 18]} />

      <ambientLight intensity={0.25} color="#4488bb" />
      <directionalLight
        position={[3, 5, 2]}
        intensity={0.7}
        color="#ffeedd"
      />
      <directionalLight
        position={[-2, 3, -1]}
        intensity={0.3}
        color="#88bbdd"
      />
      <directionalLight
        position={[0, 2, -3]}
        intensity={0.2}
        color="#00ddff"
      />

      <WaterEnvironment />
      <HumanModel />
      <ErrorArrows />
      <CameraController />

      {!isLowEndDevice && (
        <EffectComposer>
          <Bloom
            intensity={0.25}
            luminanceThreshold={0.65}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      )}
    </Canvas>
  )
}
