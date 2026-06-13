## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A["React应用"] --> B["Three.js 3D渲染引擎"]
        A --> C["Zustand 状态管理"]
        A --> D["Tailwind CSS 样式"]
    end
    subgraph "3D渲染层"
        B --> E["@react-three/fiber React绑定"]
        B --> F["@react-three/drei 辅助工具"]
        B --> G["@react-three/postprocessing 后处理"]
    end
    subgraph "数据层"
        C --> H["泳姿动画数据"]
        C --> I["关键帧数据"]
        C --> J["肌肉热力图数据"]
        C --> K["动作要领文本数据"]
    end
```

## 2. 技术说明

- 前端：React@18 + TypeScript + Tailwind CSS@3 + Vite
- 3D渲染：Three.js + @react-three/fiber + @react-three/drei + @react-three/postprocessing
- 状态管理：Zustand
- 初始化工具：vite-init
- 后端：无（纯前端项目，所有数据内置）
- 数据库：无

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主页面，包含3D模型、泳姿切换、时间轴等所有功能 |

## 4. 核心数据结构

### 4.1 泳姿动画帧数据

每个泳姿由一系列关键帧组成，帧间使用线性插值过渡：

```typescript
interface JointRotation {
  joint: string
  x: number
  y: number
  z: number
}

interface KeyFrame {
  frame: number
  joints: JointRotation[]
  muscleActivation?: Record<string, number>
}

interface StrokeAnimation {
  id: string
  name: string
  totalFrames: number
  fps: number
  keyFrames: KeyFrame[]
  keyNodes: KeyNode[]
}

interface KeyNode {
  frame: number
  label: string
  tips: string
  commonErrors: string[]
}

interface MuscleGroup {
  id: string
  name: string
  vertices: number[]
}
```

### 4.2 状态管理

```typescript
interface AppStore {
  currentStroke: 'freestyle' | 'breaststroke' | 'butterfly' | 'backstroke'
  currentFrame: number
  isPlaying: boolean
  playbackSpeed: number
  showMuscleHeatmap: boolean
  breaststrokeMode: 'correct' | 'error'
  cameraPreset: 'front' | 'side' | 'top' | 'free'
  modelQuality: 'low' | 'high'
  selectedKeyNode: KeyNode | null
}
```

## 5. 组件架构

```mermaid
flowchart TB
    App --> Scene3D
    App --> UIOverlay
    Scene3D --> HumanModel
    Scene3D --> MuscleHeatmap
    Scene3D --> ErrorArrows
    Scene3D --> WaterEnvironment
    Scene3D --> CameraController
    UIOverlay --> StrokeSelector
    UIOverlay --> TimelineController
    UIOverlay --> KeyNodeMarkers
    UIOverlay --> TipPanel
    UIOverlay --> ViewPresetButtons
    UIOverlay --> LoadingIndicator
    UIOverlay --> BreaststrokeToggle
    HumanModel --> LowPolyModel
    HumanModel --> HighPolyModel
```

## 6. 关键技术方案

### 6.1 人体模型与骨骼动画

- 使用程序化生成的骨骼人体模型（无需外部模型文件）
- 低模：基础几何体拼接（球体+圆柱体），约3000-5000面
- 高模：平滑几何体+细分，约15000-20000面
- 骨骼系统：基于层级结构的关节旋转，包含头部、躯干、上臂、前臂、手、大腿、小腿、脚等关节
- 动画：关键帧驱动，帧间线性插值（LERP）

### 6.2 肌肉热力图

- 在人体模型表面定义肌肉区域（通过顶点分组）
- 每帧根据当前动作计算肌肉激活程度（0-1）
- 使用顶点颜色着色：激活值0→淡蓝色(#88CCFF)，激活值1→红色(#FF2222)
- 自由泳划臂阶段：肱三头肌和背阔肌激活值高

### 6.3 蛙泳错误动作对比

- 正确版和错误版使用不同的关键帧数据
- 错误版在关键帧中修改蹬腿外翻角度、夹水幅度
- 红色箭头使用Three.js ArrowHelper或自定义几何体渲染
- 箭头位置和方向根据错误类型计算

### 6.4 模型渐进加载

- 页面加载时立即渲染低面数模型
- 高面数模型使用Suspense异步加载
- 加载完成后通过morph或淡入淡出平滑替换
- 加载进度通过useProgress钩子获取

### 6.5 性能优化策略

- 限制渲染分辨率为设备像素比的1倍（非Retina双倍）
- 使用requestAnimationFrame控制帧率，目标30FPS
- 非可见区域不渲染（视锥体剔除）
- 几何体复用（InstancedMesh用于对称部位）
- 材质使用MeshPhongMaterial（比MeshStandardMaterial轻量）
- 关闭抗锯齿在低端设备
