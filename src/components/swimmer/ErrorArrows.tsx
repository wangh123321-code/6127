import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '@/store/useStore'

function ErrorArrow({ 
  originBoneName, 
  offset = [0, 0, 0] as [number, number, number],
  direction, 
  length = 0.3,
  visible = true
}: { 
  originBoneName: string
  offset?: [number, number, number]
  direction: [number, number, number]
  length?: number
  visible?: boolean
}) {
  const arrowRef = useRef<THREE.ArrowHelper>(null)
  const dir = useMemo(() => new THREE.Vector3(...direction).normalize(), [direction])
  const skeleton = useStore((s) => s.skeleton)
  const tempWorldPos = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    if (!arrowRef.current || !skeleton) return
    const bone = skeleton.get(originBoneName)
    if (!bone) return

    bone.getWorldPosition(tempWorldPos)
    tempWorldPos.add(new THREE.Vector3(...offset))
    arrowRef.current.position.copy(tempWorldPos)
    arrowRef.current.visible = visible
  })

  return (
    <arrowHelper
      ref={arrowRef}
      args={[dir, new THREE.Vector3(0, 0, 0), length, 0xff3333, 0.1, 0.05]}
      visible={visible}
    />
  )
}

export default function ErrorArrows() {
  const currentStroke = useStore((s) => s.currentStroke)
  const breaststrokeMode = useStore((s) => s.breaststrokeMode)
  const currentFrame = useStore((s) => s.currentFrame)
  const skeleton = useStore((s) => s.skeleton)

  if (currentStroke !== 'breaststroke' || breaststrokeMode !== 'error' || !skeleton) return null

  const isKickPhase = currentFrame >= 20 && currentFrame <= 55
  const isSqueezePhase = currentFrame >= 55 && currentFrame <= 75

  return (
    <group>
      {isKickPhase && (
        <>
          <ErrorArrow
            originBoneName="left_ankle"
            offset={[0, 0, 0.15]}
            direction={[0, 0.2, 0.8]}
            length={0.4}
            visible={isKickPhase}
          />
          <ErrorArrow
            originBoneName="right_ankle"
            offset={[0, 0, -0.15]}
            direction={[0, 0.2, -0.8]}
            length={0.4}
            visible={isKickPhase}
          />
          <ErrorArrow
            originBoneName="left_knee"
            offset={[0, -0.2, 0.1]}
            direction={[0, -0.3, 0.5]}
            length={0.25}
            visible={isKickPhase}
          />
          <ErrorArrow
            originBoneName="right_knee"
            offset={[0, -0.2, -0.1]}
            direction={[0, -0.3, -0.5]}
            length={0.25}
            visible={isKickPhase}
          />
        </>
      )}
      {isSqueezePhase && (
        <>
          <ErrorArrow
            originBoneName="left_ankle"
            offset={[0, 0, 0]}
            direction={[0, 0, -0.8]}
            length={0.3}
            visible={isSqueezePhase}
          />
          <ErrorArrow
            originBoneName="right_ankle"
            offset={[0, 0, 0]}
            direction={[0, 0, 0.8]}
            length={0.3}
            visible={isSqueezePhase}
          />
        </>
      )}
    </group>
  )
}
