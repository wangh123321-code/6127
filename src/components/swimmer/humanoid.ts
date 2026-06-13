import * as THREE from 'three'

export interface BoneConfig {
  name: string
  parent: string | null
  position: [number, number, number]
}

export const BONE_CONFIG: BoneConfig[] = [
  { name: 'pelvis', parent: null, position: [0, 0, 0] },
  { name: 'spine', parent: 'pelvis', position: [0, 0.45, 0] },
  { name: 'chest', parent: 'spine', position: [0, 0.35, 0] },
  { name: 'neck', parent: 'chest', position: [0, 0.35, 0] },
  { name: 'head', parent: 'neck', position: [0, 0.22, 0] },
  { name: 'left_clavicle', parent: 'chest', position: [0, 0.15, 0.18] },
  { name: 'left_shoulder', parent: 'left_clavicle', position: [0, 0, 0.15] },
  { name: 'left_elbow', parent: 'left_shoulder', position: [0, -0.4, 0] },
  { name: 'left_wrist', parent: 'left_elbow', position: [0, -0.35, 0] },
  { name: 'left_hand', parent: 'left_wrist', position: [0, -0.12, 0] },
  { name: 'right_clavicle', parent: 'chest', position: [0, 0.15, -0.18] },
  { name: 'right_shoulder', parent: 'right_clavicle', position: [0, 0, -0.15] },
  { name: 'right_elbow', parent: 'right_shoulder', position: [0, -0.4, 0] },
  { name: 'right_wrist', parent: 'right_elbow', position: [0, -0.35, 0] },
  { name: 'right_hand', parent: 'right_wrist', position: [0, -0.12, 0] },
  { name: 'left_hip', parent: 'pelvis', position: [0, -0.05, 0.13] },
  { name: 'left_knee', parent: 'left_hip', position: [0, -0.5, 0] },
  { name: 'left_ankle', parent: 'left_knee', position: [0, -0.48, 0] },
  { name: 'left_foot', parent: 'left_ankle', position: [0, -0.08, 0.12] },
  { name: 'right_hip', parent: 'pelvis', position: [0, -0.05, -0.13] },
  { name: 'right_knee', parent: 'right_hip', position: [0, -0.5, 0] },
  { name: 'right_ankle', parent: 'right_knee', position: [0, -0.48, 0] },
  { name: 'right_foot', parent: 'right_ankle', position: [0, -0.08, 0.12] },
]

export function createSkeleton(): Map<string, THREE.Bone> {
  const bones = new Map<string, THREE.Bone>()

  for (const config of BONE_CONFIG) {
    const bone = new THREE.Bone()
    bone.name = config.name
    bone.position.set(...config.position)
    bones.set(config.name, bone)
  }

  for (const config of BONE_CONFIG) {
    if (config.parent) {
      const parent = bones.get(config.parent)
      const child = bones.get(config.name)
      if (parent && child) {
        parent.add(child)
      }
    }
  }

  return bones
}

export interface BodyPartMesh {
  mesh: THREE.Mesh
  boneName: string
  muscleGroup?: string
}

export function createBodyMeshes(
  quality: 'low' | 'high',
  material: THREE.Material
): BodyPartMesh[] {
  const segments = quality === 'high' ? 16 : 6
  const meshes: BodyPartMesh[] = []

  const torsoGeo = new THREE.CapsuleGeometry(0.18, 0.85, 4, segments)
  const torso = new THREE.Mesh(torsoGeo, material)
  torso.position.y = 0.5
  meshes.push({ mesh: torso, boneName: 'spine' })

  const pelvisGeo = new THREE.CapsuleGeometry(0.15, 0.2, 4, segments)
  const pelvis = new THREE.Mesh(pelvisGeo, material)
  pelvis.position.y = -0.1
  meshes.push({ mesh: pelvis, boneName: 'pelvis' })

  const headGeo = new THREE.SphereGeometry(0.14, segments, segments)
  const head = new THREE.Mesh(headGeo, material)
  head.position.y = 0.05
  meshes.push({ mesh: head, boneName: 'head' })

  const neckGeo = new THREE.CapsuleGeometry(0.05, 0.12, 2, segments)
  const neck = new THREE.Mesh(neckGeo, material)
  neck.position.y = -0.06
  meshes.push({ mesh: neck, boneName: 'neck' })

  const upperArmGeo = new THREE.CapsuleGeometry(0.06, 0.32, 2, segments)
  const leftUpperArm = new THREE.Mesh(upperArmGeo, material)
  leftUpperArm.position.y = -0.16
  leftUpperArm.rotation.z = 0.1
  meshes.push({ mesh: leftUpperArm, boneName: 'left_shoulder', muscleGroup: 'triceps_left' })

  const rightUpperArm = new THREE.Mesh(upperArmGeo, material)
  rightUpperArm.position.y = -0.16
  rightUpperArm.rotation.z = -0.1
  meshes.push({ mesh: rightUpperArm, boneName: 'right_shoulder', muscleGroup: 'triceps_right' })

  const forearmGeo = new THREE.CapsuleGeometry(0.05, 0.28, 2, segments)
  const leftForearm = new THREE.Mesh(forearmGeo, material)
  leftForearm.position.y = -0.14
  meshes.push({ mesh: leftForearm, boneName: 'left_elbow', muscleGroup: 'triceps_left' })

  const rightForearm = new THREE.Mesh(forearmGeo, material)
  rightForearm.position.y = -0.14
  meshes.push({ mesh: rightForearm, boneName: 'right_elbow', muscleGroup: 'triceps_right' })

  const handGeo = new THREE.SphereGeometry(0.04, segments, segments)
  const leftHand = new THREE.Mesh(handGeo, material)
  leftHand.position.y = -0.06
  meshes.push({ mesh: leftHand, boneName: 'left_wrist' })

  const rightHand = new THREE.Mesh(handGeo, material)
  rightHand.position.y = -0.06
  meshes.push({ mesh: rightHand, boneName: 'right_wrist' })

  const thighGeo = new THREE.CapsuleGeometry(0.09, 0.38, 2, segments)
  const leftThigh = new THREE.Mesh(thighGeo, material)
  leftThigh.position.y = -0.2
  meshes.push({ mesh: leftThigh, boneName: 'left_hip' })

  const rightThigh = new THREE.Mesh(thighGeo, material)
  rightThigh.position.y = -0.2
  meshes.push({ mesh: rightThigh, boneName: 'right_hip' })

  const calfGeo = new THREE.CapsuleGeometry(0.065, 0.34, 2, segments)
  const leftCalf = new THREE.Mesh(calfGeo, material)
  leftCalf.position.y = -0.18
  meshes.push({ mesh: leftCalf, boneName: 'left_knee' })

  const rightCalf = new THREE.Mesh(calfGeo, material)
  rightCalf.position.y = -0.18
  meshes.push({ mesh: rightCalf, boneName: 'right_knee' })

  const footGeo = new THREE.BoxGeometry(0.07, 0.04, 0.16, segments, 1, segments)
  const leftFoot = new THREE.Mesh(footGeo, material)
  leftFoot.position.set(0, -0.02, 0.04)
  meshes.push({ mesh: leftFoot, boneName: 'left_ankle' })

  const rightFoot = new THREE.Mesh(footGeo, material)
  rightFoot.position.set(0, -0.02, 0.04)
  meshes.push({ mesh: rightFoot, boneName: 'right_ankle' })

  const backGeo = new THREE.CapsuleGeometry(0.16, 0.55, 4, segments)
  const back = new THREE.Mesh(backGeo, material)
  back.position.y = 0.3
  meshes.push({ mesh: back, boneName: 'chest' })

  const latsLeftGeo = new THREE.CapsuleGeometry(0.06, 0.35, 2, segments)
  const latsLeft = new THREE.Mesh(latsLeftGeo, material.clone())
  latsLeft.position.set(0, 0.35, 0.12)
  latsLeft.rotation.z = 0.2
  meshes.push({ mesh: latsLeft, boneName: 'chest', muscleGroup: 'lats_left' })

  const latsRightGeo = new THREE.CapsuleGeometry(0.06, 0.35, 2, segments)
  const latsRight = new THREE.Mesh(latsRightGeo, material.clone())
  latsRight.position.set(0, 0.35, -0.12)
  latsRight.rotation.z = -0.2
  meshes.push({ mesh: latsRight, boneName: 'chest', muscleGroup: 'lats_right' })

  return meshes
}

export function updateSkeletonFromFrame(
  bones: Map<string, THREE.Bone>,
  joints: Record<string, { x: number; y: number; z: number }>
) {
  for (const [name, rotation] of Object.entries(joints)) {
    const bone = bones.get(name)
    if (bone) {
      bone.rotation.set(rotation.x, rotation.y, rotation.z)
    }
  }
}

export function applyMuscleHeatmap(
  meshes: BodyPartMesh[],
  muscleActivation: Record<string, number>,
  enabled: boolean
) {
  const inactiveColor = new THREE.Color(0.35, 0.55, 0.75)
  const activeColor = new THREE.Color(1, 0.13, 0.13)
  const defaultColor = new THREE.Color(0.55, 0.75, 0.85)

  for (const part of meshes) {
    const mat = part.mesh.material as THREE.MeshPhongMaterial
    if (!mat) continue

    if (!enabled || !part.muscleGroup) {
      mat.color.copy(defaultColor)
      mat.opacity = 0.55
      continue
    }

    const activation = muscleActivation[part.muscleGroup] ?? 0
    mat.color.copy(inactiveColor).lerp(activeColor, activation)
    mat.opacity = 0.45 + activation * 0.35
  }
}
