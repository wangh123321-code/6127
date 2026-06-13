import type { StrokeType, KeyNode } from '@/store/useStore'

export interface JointRotation {
  joint: string
  x: number
  y: number
  z: number
}

export interface KeyFrame {
  frame: number
  joints: JointRotation[]
  muscleActivation?: Record<string, number>
}

export interface StrokeAnimation {
  id: StrokeType
  totalFrames: number
  keyFrames: KeyFrame[]
  keyNodes: KeyNode[]
}

function kf(frame: number, joints: JointRotation[], muscle?: Record<string, number>): KeyFrame {
  return { frame, joints, muscleActivation: muscle }
}

function j(joint: string, x: number, y: number, z: number): JointRotation {
  return { joint, x, y, z }
}

export const FREESTYLE_ANIMATION: StrokeAnimation = {
  id: 'freestyle',
  totalFrames: 120,
  keyFrames: [
    kf(0, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.15, 0, 0),
      j('neck', 0.2, 0, 0),
      j('left_shoulder', -0.3, 0, -1.2),
      j('left_elbow', -0.2, 0, 0),
      j('right_shoulder', 0.5, 0, 0.8),
      j('right_elbow', -0.8, 0, 0),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.05, 0, 0),
      j('right_hip', -0.15, 0, 0),
      j('right_knee', -0.3, 0, 0),
    ], { triceps_left: 0.3, triceps_right: 0.2, lats_left: 0.2, lats_right: 0.1 }),
    kf(15, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.15, 0, 0),
      j('neck', 0.2, 0, 0),
      j('left_shoulder', -0.8, 0, -0.5),
      j('left_elbow', -0.6, 0, 0),
      j('right_shoulder', 0.8, 0, 1.5),
      j('right_elbow', -0.1, 0, 0),
      j('left_hip', -0.1, 0, 0),
      j('left_knee', -0.2, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.05, 0, 0),
    ], { triceps_left: 0.7, triceps_right: 0.1, lats_left: 0.8, lats_right: 0.1 }),
    kf(30, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.05, 0, 0.05),
      j('chest', -0.1, 0, 0.05),
      j('neck', 0.15, 0, -0.05),
      j('left_shoulder', -1.2, 0, 0.3),
      j('left_elbow', -1.4, 0, 0),
      j('right_shoulder', 1.2, 0, 1.8),
      j('right_elbow', 0, 0, 0),
      j('left_hip', 0.15, 0, 0),
      j('left_knee', -0.4, 0, 0),
      j('right_hip', -0.1, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ], { triceps_left: 0.9, triceps_right: 0.1, lats_left: 0.9, lats_right: 0.1 }),
    kf(45, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.05, 0, 0),
      j('chest', -0.1, 0, 0),
      j('neck', 0.15, 0, 0),
      j('left_shoulder', -0.5, 0, 1.0),
      j('left_elbow', -0.3, 0, 0),
      j('right_shoulder', 0.3, 0, -0.8),
      j('right_elbow', -1.0, 0, 0),
      j('left_hip', 0.05, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.3, 0, 0),
    ], { triceps_left: 0.2, triceps_right: 0.6, lats_left: 0.1, lats_right: 0.5 }),
    kf(60, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, -0.05),
      j('chest', -0.15, 0, -0.05),
      j('neck', 0.2, 0, 0.05),
      j('left_shoulder', 0.5, 0, 0.8),
      j('left_elbow', -0.8, 0, 0),
      j('right_shoulder', -0.3, 0, -1.2),
      j('right_elbow', -0.2, 0, 0),
      j('left_hip', -0.15, 0, 0),
      j('left_knee', -0.3, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.05, 0, 0),
    ], { triceps_left: 0.1, triceps_right: 0.3, lats_left: 0.1, lats_right: 0.2 }),
    kf(75, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.15, 0, 0),
      j('neck', 0.2, 0, 0),
      j('left_shoulder', 0.8, 0, 1.5),
      j('left_elbow', -0.1, 0, 0),
      j('right_shoulder', -0.8, 0, -0.5),
      j('right_elbow', -0.6, 0, 0),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.05, 0, 0),
      j('right_hip', -0.1, 0, 0),
      j('right_knee', -0.2, 0, 0),
    ], { triceps_left: 0.1, triceps_right: 0.7, lats_left: 0.1, lats_right: 0.8 }),
    kf(90, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.05, 0, -0.05),
      j('chest', -0.1, 0, -0.05),
      j('neck', 0.15, 0, 0.05),
      j('left_shoulder', 1.2, 0, 1.8),
      j('left_elbow', 0, 0, 0),
      j('right_shoulder', -1.2, 0, 0.3),
      j('right_elbow', -1.4, 0, 0),
      j('left_hip', -0.1, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.15, 0, 0),
      j('right_knee', -0.4, 0, 0),
    ], { triceps_left: 0.1, triceps_right: 0.9, lats_left: 0.1, lats_right: 0.9 }),
    kf(105, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.15, 0, 0),
      j('neck', 0.2, 0, 0),
      j('left_shoulder', 0.3, 0, -0.8),
      j('left_elbow', -1.0, 0, 0),
      j('right_shoulder', -0.5, 0, 1.0),
      j('right_elbow', -0.3, 0, 0),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.3, 0, 0),
      j('right_hip', 0.05, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ], { triceps_left: 0.6, triceps_right: 0.2, lats_left: 0.5, lats_right: 0.1 }),
    kf(119, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.15, 0, 0),
      j('neck', 0.2, 0, 0),
      j('left_shoulder', -0.3, 0, -1.2),
      j('left_elbow', -0.2, 0, 0),
      j('right_shoulder', 0.5, 0, 0.8),
      j('right_elbow', -0.8, 0, 0),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.05, 0, 0),
      j('right_hip', -0.15, 0, 0),
      j('right_knee', -0.3, 0, 0),
    ], { triceps_left: 0.3, triceps_right: 0.2, lats_left: 0.2, lats_right: 0.1 }),
  ],
  keyNodes: [
    { frame: 0, label: '左手入水', tips: '手掌斜切入水，指尖先入水，手臂前伸充分', commonErrors: ['手掌平拍水面', '手臂未伸直', '入水点过中线'] },
    { frame: 15, label: '左手抱水', tips: '高肘抱水，肘部高于手腕，前臂对准水', commonErrors: ['直臂下压', '肘部低于手腕', '抱水角度不够'] },
    { frame: 30, label: '左手推水', tips: '加速向后方推水，到大腿侧完成推水', commonErrors: ['推水不充分提前出水', '推水方向偏外'] },
    { frame: 45, label: '左手移臂', tips: '高肘低手移臂，肘部领先带动前臂前移', commonErrors: ['直臂移臂', '手掌离水太高', '移臂时身体晃动'] },
    { frame: 60, label: '右手入水', tips: '与左手入水镜像对称，注意身体滚动配合', commonErrors: ['入水过中线', '手臂前伸不足'] },
    { frame: 75, label: '右手抱水', tips: '高肘抱水，利用身体滚动协助抓水', commonErrors: ['直臂划水', '抱水时肘下沉'] },
    { frame: 90, label: '右手推水', tips: '推水到大腿侧面，完成全程划水', commonErrors: ['推水过短', '未推到大腿就出水'] },
    { frame: 105, label: '右手移臂', tips: '放松移臂，保持高肘姿态', commonErrors: ['移臂僵硬', '手离水面太高'] },
  ],
}

export const BREASTSTROKE_CORRECT: StrokeAnimation = {
  id: 'breaststroke',
  totalFrames: 120,
  keyFrames: [
    kf(0, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.1, 0, 0),
      j('neck', 0.1, 0, 0),
      j('left_shoulder', 0.3, 0, 0.6),
      j('left_elbow', -1.2, 0, -0.5),
      j('right_shoulder', 0.3, 0, -0.6),
      j('right_elbow', -1.2, 0, 0.5),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(20, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.15, 0, 0),
      j('chest', -0.2, 0, 0),
      j('neck', 0.3, 0, 0),
      j('left_shoulder', -0.5, 0, 0.5),
      j('left_elbow', -1.6, 0, -0.3),
      j('right_shoulder', -0.5, 0, -0.5),
      j('right_elbow', -1.6, 0, 0.3),
      j('left_hip', 0.3, 0, 0.4),
      j('left_knee', -1.2, 0, -0.6),
      j('right_hip', 0.3, 0, -0.4),
      j('right_knee', -1.2, 0, 0.6),
    ]),
    kf(40, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.15, 0, 0),
      j('chest', -0.2, 0, 0),
      j('neck', 0.3, 0, 0),
      j('left_shoulder', -0.5, 0, 0.3),
      j('left_elbow', -1.5, 0, -0.2),
      j('right_shoulder', -0.5, 0, -0.3),
      j('right_elbow', -1.5, 0, 0.2),
      j('left_hip', 0.4, 0, 0.7),
      j('left_knee', -1.4, 0, -0.8),
      j('right_hip', 0.4, 0, -0.7),
      j('right_knee', -1.4, 0, 0.8),
    ]),
    kf(60, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.05, 0, 0),
      j('chest', -0.08, 0, 0),
      j('neck', 0.1, 0, 0),
      j('left_shoulder', 0.2, 0, 0.4),
      j('left_elbow', -0.8, 0, -0.2),
      j('right_shoulder', 0.2, 0, -0.4),
      j('right_elbow', -0.8, 0, 0.2),
      j('left_hip', 0.05, 0, 0),
      j('left_knee', -0.15, 0, 0),
      j('right_hip', 0.05, 0, 0),
      j('right_knee', -0.15, 0, 0),
    ]),
    kf(80, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.08, 0, 0),
      j('chest', -0.1, 0, 0),
      j('neck', 0.15, 0, 0),
      j('left_shoulder', 0.3, 0, 0.5),
      j('left_elbow', -1.0, 0, -0.3),
      j('right_shoulder', 0.3, 0, -0.5),
      j('right_elbow', -1.0, 0, 0.3),
      j('left_hip', 0.1, 0, 0.1),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.1, 0, -0.1),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(119, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.1, 0, 0),
      j('neck', 0.1, 0, 0),
      j('left_shoulder', 0.3, 0, 0.6),
      j('left_elbow', -1.2, 0, -0.5),
      j('right_shoulder', 0.3, 0, -0.6),
      j('right_elbow', -1.2, 0, 0.5),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
  ],
  keyNodes: [
    { frame: 0, label: '滑行伸展', tips: '身体流线型伸展，手臂前伸并拢，双腿并拢', commonErrors: ['滑行时间不够', '身体不够伸展'] },
    { frame: 20, label: '外划抓水', tips: '双手向外划开，手掌转向外侧，肘部保持高位', commonErrors: ['划水过大', '肘部下沉', '手掌未转向'] },
    { frame: 40, label: '收腿翻脚', tips: '收腿时脚跟向臀部靠拢，脚掌外翻对准水', commonErrors: ['脚掌未外翻', '收腿过快', '膝盖分开过大'] },
    { frame: 60, label: '蹬夹水', tips: '双脚向后向外蹬出再夹拢，蹬夹一体完成', commonErrors: ['只蹬不夹', '蹬腿外翻角度不够', '夹水不充分'] },
    { frame: 80, label: '内划前伸', tips: '双手内划至胸前，然后快速前伸恢复流线型', commonErrors: ['内划后停顿', '前伸不够快'] },
  ],
}

export const BREASTSTROKE_ERROR: StrokeAnimation = {
  id: 'breaststroke',
  totalFrames: 120,
  keyFrames: [
    kf(0, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.1, 0, 0),
      j('neck', 0.1, 0, 0),
      j('left_shoulder', 0.3, 0, 0.6),
      j('left_elbow', -1.2, 0, -0.5),
      j('right_shoulder', 0.3, 0, -0.6),
      j('right_elbow', -1.2, 0, 0.5),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(20, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.2, 0, 0),
      j('chest', -0.25, 0, 0),
      j('neck', 0.4, 0, 0),
      j('left_shoulder', -0.6, 0, 0.7),
      j('left_elbow', -1.4, 0, -0.2),
      j('right_shoulder', -0.6, 0, -0.7),
      j('right_elbow', -1.4, 0, 0.2),
      j('left_hip', 0.35, 0, 0.2),
      j('left_knee', -1.0, 0, -0.3),
      j('right_hip', 0.35, 0, -0.2),
      j('right_knee', -1.0, 0, 0.3),
    ]),
    kf(40, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.2, 0, 0),
      j('chest', -0.25, 0, 0),
      j('neck', 0.4, 0, 0),
      j('left_shoulder', -0.6, 0, 0.4),
      j('left_elbow', -1.3, 0, -0.1),
      j('right_shoulder', -0.6, 0, -0.4),
      j('right_elbow', -1.3, 0, 0.1),
      j('left_hip', 0.35, 0, 0.35),
      j('left_knee', -1.1, 0, -0.35),
      j('right_hip', 0.35, 0, -0.35),
      j('right_knee', -1.1, 0, 0.35),
    ]),
    kf(60, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.05, 0, 0),
      j('chest', -0.08, 0, 0),
      j('neck', 0.1, 0, 0),
      j('left_shoulder', 0.2, 0, 0.4),
      j('left_elbow', -0.8, 0, -0.2),
      j('right_shoulder', 0.2, 0, -0.4),
      j('right_elbow', -0.8, 0, 0.2),
      j('left_hip', 0.05, 0, 0),
      j('left_knee', -0.15, 0, 0),
      j('right_hip', 0.05, 0, 0),
      j('right_knee', -0.15, 0, 0),
    ]),
    kf(80, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.08, 0, 0),
      j('chest', -0.1, 0, 0),
      j('neck', 0.15, 0, 0),
      j('left_shoulder', 0.3, 0, 0.5),
      j('left_elbow', -1.0, 0, -0.3),
      j('right_shoulder', 0.3, 0, -0.5),
      j('right_elbow', -1.0, 0, 0.3),
      j('left_hip', 0.1, 0, 0.1),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.1, 0, -0.1),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(119, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.1, 0, 0),
      j('neck', 0.1, 0, 0),
      j('left_shoulder', 0.3, 0, 0.6),
      j('left_elbow', -1.2, 0, -0.5),
      j('right_shoulder', 0.3, 0, -0.6),
      j('right_elbow', -1.2, 0, 0.5),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
  ],
  keyNodes: [
    { frame: 0, label: '滑行伸展', tips: '身体流线型伸展，手臂前伸并拢，双腿并拢', commonErrors: ['滑行时间不够', '身体不够伸展'] },
    { frame: 20, label: '外划抓水', tips: '双手向外划开，手掌转向外侧', commonErrors: ['划水过大', '肘部下沉', '手掌未转向'] },
    { frame: 40, label: '收腿翻脚(错误)', tips: '脚掌未充分外翻，蹬腿角度不够', commonErrors: ['脚掌未外翻 - 红色箭头标注', '收腿过快', '膝盖分开过大'] },
    { frame: 60, label: '蹬夹水(错误)', tips: '蹬腿外翻角度不够，夹水不充分', commonErrors: ['蹬腿外翻角度不够 - 红色箭头标注', '只蹬不夹 - 红色箭头标注', '夹水不充分'] },
    { frame: 80, label: '内划前伸', tips: '双手内划至胸前', commonErrors: ['内划后停顿', '前伸不够快'] },
  ],
}

export const BUTTERFLY_ANIMATION: StrokeAnimation = {
  id: 'butterfly',
  totalFrames: 120,
  keyFrames: [
    kf(0, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.15, 0, 0),
      j('chest', -0.2, 0, 0),
      j('neck', 0.3, 0, 0),
      j('left_shoulder', -0.8, 0, 0.8),
      j('left_elbow', -0.3, 0, 0),
      j('right_shoulder', -0.8, 0, -0.8),
      j('right_elbow', -0.3, 0, 0),
      j('left_hip', 0.05, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.05, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(15, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.2, 0, 0),
      j('chest', -0.3, 0, 0),
      j('neck', 0.4, 0, 0),
      j('left_shoulder', -1.0, 0, 0.5),
      j('left_elbow', -1.2, 0, 0),
      j('right_shoulder', -1.0, 0, -0.5),
      j('right_elbow', -1.2, 0, 0),
      j('left_hip', 0.1, 0, 0.1),
      j('left_knee', -0.2, 0, 0),
      j('right_hip', 0.1, 0, -0.1),
      j('right_knee', -0.2, 0, 0),
    ]),
    kf(30, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.1, 0, 0),
      j('chest', -0.15, 0, 0),
      j('neck', 0.2, 0, 0),
      j('left_shoulder', -0.5, 0, 1.2),
      j('left_elbow', -0.4, 0, 0),
      j('right_shoulder', -0.5, 0, -1.2),
      j('right_elbow', -0.4, 0, 0),
      j('left_hip', 0.05, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.05, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(50, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.05, 0, 0),
      j('chest', 0.1, 0, 0),
      j('neck', -0.15, 0, 0),
      j('left_shoulder', 0.8, 0, 1.5),
      j('left_elbow', -0.1, 0, 0),
      j('right_shoulder', 0.8, 0, -1.5),
      j('right_elbow', -0.1, 0, 0),
      j('left_hip', 0.15, 0, 0.1),
      j('left_knee', -0.3, 0, 0),
      j('right_hip', 0.15, 0, -0.1),
      j('right_knee', -0.3, 0, 0),
    ]),
    kf(70, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.05, 0, 0),
      j('chest', 0.08, 0, 0),
      j('neck', -0.1, 0, 0),
      j('left_shoulder', 1.2, 0, 1.2),
      j('left_elbow', 0, 0, 0),
      j('right_shoulder', 1.2, 0, -1.2),
      j('right_elbow', 0, 0, 0),
      j('left_hip', 0.1, 0, 0.05),
      j('left_knee', -0.2, 0, 0),
      j('right_hip', 0.1, 0, -0.05),
      j('right_knee', -0.2, 0, 0),
    ]),
    kf(90, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.05, 0, 0),
      j('chest', -0.08, 0, 0),
      j('neck', 0.1, 0, 0),
      j('left_shoulder', 0.5, 0, 0.5),
      j('left_elbow', -0.3, 0, 0),
      j('right_shoulder', 0.5, 0, -0.5),
      j('right_elbow', -0.3, 0, 0),
      j('left_hip', 0.05, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.05, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(119, [
      j('pelvis', 0, 0, 0),
      j('spine', -0.15, 0, 0),
      j('chest', -0.2, 0, 0),
      j('neck', 0.3, 0, 0),
      j('left_shoulder', -0.8, 0, 0.8),
      j('left_elbow', -0.3, 0, 0),
      j('right_shoulder', -0.8, 0, -0.8),
      j('right_elbow', -0.3, 0, 0),
      j('left_hip', 0.05, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.05, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
  ],
  keyNodes: [
    { frame: 0, label: '入水', tips: '双手同时入水，拇指先入水，肩宽距离', commonErrors: ['双手入水过宽或过窄', '入水时无下压动作'] },
    { frame: 15, label: '外划抓水', tips: '双手向外划开，高肘抱水，掌心向后', commonErrors: ['直臂下压', '肘部下沉'] },
    { frame: 30, label: '内划', tips: '双手向内后方划水，加速划水到腹部下方', commonErrors: ['划水路线过短', '未利用躯干力量'] },
    { frame: 50, label: '推水', tips: '双手加速向后方推水到大腿', commonErrors: ['推水不充分', '推水时身体未上抬'] },
    { frame: 70, label: '出水移臂', tips: '双手同时出水，低平甩出，空中移臂要快', commonErrors: ['移臂过高', '移臂速度慢'] },
    { frame: 90, label: '二次打腿', tips: '移臂入水时第二次打腿，配合手入水下压', commonErrors: ['打腿时机不对', '只打一次腿'] },
  ],
}

export const BACKSTROKE_ANIMATION: StrokeAnimation = {
  id: 'backstroke',
  totalFrames: 120,
  keyFrames: [
    kf(0, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.15, 0, 0),
      j('chest', 0.2, 0, 0),
      j('neck', -0.2, 0, 0),
      j('left_shoulder', 0.3, 0, -1.2),
      j('left_elbow', -0.2, 0, 0),
      j('right_shoulder', -0.5, 0, 0.8),
      j('right_elbow', -0.8, 0, 0),
      j('left_hip', -0.1, 0, 0),
      j('left_knee', -0.05, 0, 0),
      j('right_hip', 0.15, 0, 0),
      j('right_knee', -0.3, 0, 0),
    ]),
    kf(15, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.15, 0, 0),
      j('chest', 0.2, 0, 0),
      j('neck', -0.2, 0, 0),
      j('left_shoulder', 0.8, 0, -1.5),
      j('left_elbow', -0.1, 0, 0),
      j('right_shoulder', -0.8, 0, 0.5),
      j('right_elbow', -0.6, 0, 0),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.2, 0, 0),
      j('right_hip', -0.1, 0, 0),
      j('right_knee', -0.05, 0, 0),
    ]),
    kf(30, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.1, 0, 0),
      j('chest', 0.15, 0, 0),
      j('neck', -0.15, 0, 0),
      j('left_shoulder', 1.2, 0, -1.0),
      j('left_elbow', -0.4, 0, 0),
      j('right_shoulder', -1.2, 0, 0.3),
      j('right_elbow', -1.4, 0, 0),
      j('left_hip', 0.15, 0, 0),
      j('left_knee', -0.4, 0, 0),
      j('right_hip', -0.05, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(45, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.15, 0, 0),
      j('chest', 0.2, 0, 0),
      j('neck', -0.2, 0, 0),
      j('left_shoulder', 0.5, 0, 0.3),
      j('left_elbow', -1.0, 0, 0),
      j('right_shoulder', -0.3, 0, -0.8),
      j('right_elbow', -0.3, 0, 0),
      j('left_hip', 0.05, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.3, 0, 0),
    ]),
    kf(60, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.15, 0, 0),
      j('chest', 0.2, 0, 0),
      j('neck', -0.2, 0, 0),
      j('left_shoulder', -0.5, 0, 0.8),
      j('left_elbow', -0.8, 0, 0),
      j('right_shoulder', 0.3, 0, -1.2),
      j('right_elbow', -0.2, 0, 0),
      j('left_hip', 0.15, 0, 0),
      j('left_knee', -0.3, 0, 0),
      j('right_hip', -0.1, 0, 0),
      j('right_knee', -0.05, 0, 0),
    ]),
    kf(75, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.15, 0, 0),
      j('chest', 0.2, 0, 0),
      j('neck', -0.2, 0, 0),
      j('left_shoulder', -0.8, 0, 0.5),
      j('left_elbow', -0.6, 0, 0),
      j('right_shoulder', 0.8, 0, -1.5),
      j('right_elbow', -0.1, 0, 0),
      j('left_hip', -0.1, 0, 0),
      j('left_knee', -0.05, 0, 0),
      j('right_hip', 0.1, 0, 0),
      j('right_knee', -0.2, 0, 0),
    ]),
    kf(90, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.1, 0, 0),
      j('chest', 0.15, 0, 0),
      j('neck', -0.15, 0, 0),
      j('left_shoulder', -1.2, 0, 0.3),
      j('left_elbow', -1.4, 0, 0),
      j('right_shoulder', 1.2, 0, -1.0),
      j('right_elbow', -0.4, 0, 0),
      j('left_hip', -0.05, 0, 0),
      j('left_knee', -0.1, 0, 0),
      j('right_hip', 0.15, 0, 0),
      j('right_knee', -0.4, 0, 0),
    ]),
    kf(105, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.15, 0, 0),
      j('chest', 0.2, 0, 0),
      j('neck', -0.2, 0, 0),
      j('left_shoulder', -0.3, 0, -0.8),
      j('left_elbow', -0.3, 0, 0),
      j('right_shoulder', 0.5, 0, 0.3),
      j('right_elbow', -1.0, 0, 0),
      j('left_hip', 0.1, 0, 0),
      j('left_knee', -0.3, 0, 0),
      j('right_hip', 0.05, 0, 0),
      j('right_knee', -0.1, 0, 0),
    ]),
    kf(119, [
      j('pelvis', 0, 0, 0),
      j('spine', 0.15, 0, 0),
      j('chest', 0.2, 0, 0),
      j('neck', -0.2, 0, 0),
      j('left_shoulder', 0.3, 0, -1.2),
      j('left_elbow', -0.2, 0, 0),
      j('right_shoulder', -0.5, 0, 0.8),
      j('right_elbow', -0.8, 0, 0),
      j('left_hip', -0.1, 0, 0),
      j('left_knee', -0.05, 0, 0),
      j('right_hip', 0.15, 0, 0),
      j('right_knee', -0.3, 0, 0),
    ]),
  ],
  keyNodes: [
    { frame: 0, label: '左手入水', tips: '手臂伸直入水，小指先入水，入水点在肩的正前方', commonErrors: ['手臂弯曲入水', '入水点过中线或过宽', '手背拍水'] },
    { frame: 15, label: '左手抓水', tips: '手掌转向下方抓水，屈臂开始划水', commonErrors: ['直臂划水', '抓水过深'] },
    { frame: 30, label: '左手推水', tips: '向脚的方向推水到大腿旁', commonErrors: ['推水不充分', '推水时身体侧倾过大'] },
    { frame: 45, label: '左手出水', tips: '手臂自然出水，拇指先出水', commonErrors: ['出水时用力甩臂', '手入水前过早弯曲'] },
    { frame: 60, label: '右手入水', tips: '与左手入水镜像对称', commonErrors: ['双臂配合不协调', '入水时机不对'] },
    { frame: 90, label: '右手推水', tips: '向脚方向加速推水', commonErrors: ['推水路线不直', '推水时身体下沉'] },
  ],
}

export const STROKE_ANIMATIONS: Record<StrokeType, StrokeAnimation> = {
  freestyle: FREESTYLE_ANIMATION,
  breaststroke: BREASTSTROKE_CORRECT,
  butterfly: BUTTERFLY_ANIMATION,
  backstroke: BACKSTROKE_ANIMATION,
}

export function interpolateFrame(
  keyFrames: KeyFrame[],
  frame: number
): { joints: Record<string, { x: number; y: number; z: number }>; muscleActivation: Record<string, number> } {
  if (keyFrames.length === 0) {
    return { joints: {}, muscleActivation: {} }
  }

  const lastFrame = keyFrames[keyFrames.length - 1].frame
  const totalFrames = lastFrame + 1
  const f = ((frame % totalFrames) + totalFrames) % totalFrames

  let prevIdx = 0
  let nextIdx = 1
  for (let i = 0; i < keyFrames.length - 1; i++) {
    if (f >= keyFrames[i].frame && f <= keyFrames[i + 1].frame) {
      prevIdx = i
      nextIdx = i + 1
      break
    }
  }

  const prev = keyFrames[prevIdx]
  const next = keyFrames[nextIdx]
  const range = next.frame - prev.frame
  const t = range === 0 ? 0 : (f - prev.frame) / range

  const joints: Record<string, { x: number; y: number; z: number }> = {}
  const allJoints = new Set<string>()
  prev.joints.forEach((j) => allJoints.add(j.joint))
  next.joints.forEach((j) => allJoints.add(j.joint))

  for (const jointName of allJoints) {
    const p = prev.joints.find((j) => j.joint === jointName)
    const n = next.joints.find((j) => j.joint === jointName)
    joints[jointName] = {
      x: (p?.x ?? 0) + ((n?.x ?? 0) - (p?.x ?? 0)) * t,
      y: (p?.y ?? 0) + ((n?.y ?? 0) - (p?.y ?? 0)) * t,
      z: (p?.z ?? 0) + ((n?.z ?? 0) - (p?.z ?? 0)) * t,
    }
  }

  const muscleActivation: Record<string, number> = {}
  if (prev.muscleActivation || next.muscleActivation) {
    const allMuscles = new Set([
      ...Object.keys(prev.muscleActivation || {}),
      ...Object.keys(next.muscleActivation || {}),
    ])
    for (const muscle of allMuscles) {
      const pVal = prev.muscleActivation?.[muscle] ?? 0
      const nVal = next.muscleActivation?.[muscle] ?? 0
      muscleActivation[muscle] = pVal + (nVal - pVal) * t
    }
  }

  return { joints, muscleActivation }
}
