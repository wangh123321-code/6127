import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore, STROKE_TOTAL_FRAMES } from '@/store/useStore'
import { interpolateFrame, BREASTSTROKE_ERROR, STROKE_ANIMATIONS } from '@/data/strokes'
import {
  createSkeleton,
  createBodyMeshes,
  updateSkeletonFromFrame,
  applyMuscleHeatmap,
  type BodyPartMesh,
} from '@/components/swimmer/humanoid'

function HumanBody({ 
  quality, 
  targetOpacity = 1 
}: { 
  quality: 'low' | 'high'
  targetOpacity?: number
}) {
  const groupRef = useRef<THREE.Group>(null)
  const bonesRef = useRef<Map<string, THREE.Bone> | null>(null)
  const bodyPartsRef = useRef<BodyPartMesh[]>([])
  const lastFrameRef = useRef(-1)
  const opacityRef = useRef(0)

  const currentStroke = useStore((s) => s.currentStroke)
  const currentFrame = useStore((s) => s.currentFrame)
  const isPlaying = useStore((s) => s.isPlaying)
  const showMuscleHeatmap = useStore((s) => s.showMuscleHeatmap)
  const breaststrokeMode = useStore((s) => s.breaststrokeMode)
  const setCurrentFrame = useStore((s) => s.setCurrentFrame)
  const setSkeleton = useStore((s) => s.setSkeleton)

  const baseMaterial = new THREE.MeshPhongMaterial({
    color: new THREE.Color(0.55, 0.75, 0.85),
    transparent: true,
    opacity: 0.55,
    shininess: 60,
    side: THREE.DoubleSide,
  })

  useEffect(() => {
    if (!groupRef.current) return

    const bones = createSkeleton()
    bonesRef.current = bones
    if (quality === 'high') {
      setSkeleton(bones)
    }

    const bodyParts = createBodyMeshes(quality, baseMaterial.clone())
    bodyPartsRef.current = bodyParts

    while (groupRef.current.children.length > 0) {
      groupRef.current.remove(groupRef.current.children[0])
    }

    const rootBone = bones.get('pelvis')
    if (rootBone) {
      groupRef.current.add(rootBone)
    }

    for (const part of bodyParts) {
      const bone = bones.get(part.boneName)
      if (bone) {
        bone.add(part.mesh)
      }
    }

    return () => {
      if (quality === 'high') {
        setSkeleton(null)
      }
    }
  }, [quality, baseMaterial, setSkeleton])

  useFrame(() => {
    const target = quality === 'high' ? targetOpacity : (1 - targetOpacity)
    opacityRef.current += (target - opacityRef.current) * 0.08

    for (const part of bodyPartsRef.current) {
      const mat = part.mesh.material as THREE.MeshPhongMaterial
      if (mat) {
        const baseOpacity = part.muscleGroup ? 0.45 : 0.55
        mat.opacity = baseOpacity * opacityRef.current
        mat.transparent = true
      }
    }

    if (opacityRef.current < 0.01) {
      groupRef.current?.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.visible = false
        }
      })
    } else {
      groupRef.current?.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.visible = true
        }
      })
    }
  })

  const animTimeRef = useRef(0)
  const targetFPS = 30
  const frameInterval = 1 / targetFPS
  const isMaster = quality === 'high' || targetOpacity < 0.5

  useFrame((_, delta) => {
    if (!isMaster) return
    if (isPlaying) {
      animTimeRef.current += delta

      while (animTimeRef.current >= frameInterval) {
        animTimeRef.current -= frameInterval
        const totalFrames = STROKE_TOTAL_FRAMES[currentStroke]
        const nextFrame = (currentFrame + 1) % totalFrames
        setCurrentFrame(nextFrame)
      }
    }
  })

  useFrame(() => {
    if (currentFrame === lastFrameRef.current) return
    lastFrameRef.current = currentFrame

    if (!bonesRef.current) return

    const anim =
      currentStroke === 'breaststroke' && breaststrokeMode === 'error'
        ? BREASTSTROKE_ERROR
        : STROKE_ANIMATIONS[currentStroke]

    const { joints, muscleActivation } = interpolateFrame(anim.keyFrames, currentFrame)
    updateSkeletonFromFrame(bonesRef.current, joints)

    const heatmapEnabled = currentStroke === 'freestyle' && showMuscleHeatmap && quality === 'high'
    applyMuscleHeatmap(bodyPartsRef.current, muscleActivation, heatmapEnabled)
  })

  return <group ref={groupRef} position={[0, 0.5, 0]} rotation={[0, 0, 0]} />
}

export default function HumanModel() {
  const highModelLoaded = useStore((s) => s.highModelLoaded)
  const setHighModelLoaded = useStore((s) => s.setHighModelLoaded)

  useEffect(() => {
    const timer = setTimeout(() => {
      setHighModelLoaded(true)
    }, 2000)
    return () => clearTimeout(timer)
  }, [setHighModelLoaded])

  const targetOpacity = highModelLoaded ? 1 : 0

  return (
    <group>
      <HumanBody quality="low" targetOpacity={targetOpacity} />
      <HumanBody quality="high" targetOpacity={targetOpacity} />
    </group>
  )
}
