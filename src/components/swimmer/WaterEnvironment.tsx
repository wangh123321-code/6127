import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PARTICLE_COUNT = 120

export default function WaterEnvironment() {
  const particlesRef = useRef<THREE.Points>(null)
  const raysRef = useRef<THREE.Group>(null)

  const particles = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8
    }
    return positions
  }, [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (particlesRef.current) {
      const pos = particlesRef.current.geometry.attributes.position
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const idx = i * 3
        ;(pos.array as Float32Array)[idx + 1] += Math.sin(t * 0.3 + i) * 0.0008
        ;(pos.array as Float32Array)[idx] += Math.cos(t * 0.2 + i * 0.5) * 0.0005
      }
      pos.needsUpdate = true
    }
    if (raysRef.current) {
      raysRef.current.rotation.y = t * 0.02
    }
  })

  return (
    <group>
      <pointLight position={[2, 4, 2]} intensity={0.6} color="#88ccff" distance={12} />
      <pointLight position={[-2, 3, -1]} intensity={0.3} color="#4488cc" distance={10} />

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            array={particles}
            count={PARTICLE_COUNT}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#88ddff"
          transparent
          opacity={0.4}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <group ref={raysRef}>
        {Array.from({ length: 5 }).map((_, i) => (
          <mesh
            key={i}
            position={[(i - 2) * 1.5, 4, (i - 2) * 0.5]}
            rotation={[0.1, (i - 2) * 0.15, 0]}
          >
            <cylinderGeometry args={[0.02, 0.4, 6, 6, 1, true]} />
            <meshBasicMaterial
              color="#66aadd"
              transparent
              opacity={0.04}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
