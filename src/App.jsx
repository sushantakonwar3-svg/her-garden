import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import World from './World'
import Overlay from './ui/Overlay'
import { REEL, CODE, SCENE_H } from './night/tod'
import { CodeEditor } from './night/CodeEditor'
import { ReelOverlay } from './night/Reel'

// ?q=low | medium | high (auto-selects low on mobile/low-core devices, medium otherwise)
function detectQuality() {
  const param = new URLSearchParams(window.location.search).get('q')
  if (param === 'low' || param === 'medium' || param === 'high') return param
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768
  const lowCores = (navigator.hardwareConcurrency || 8) <= 4
  return isMobile || lowCores ? 'low' : 'medium'
}
const quality = detectQuality()
const maxDpr = quality === 'low' ? 1 : quality === 'medium' ? 1.25 : 1.5

export default function App() {
  return (
    <>
      <div style={CODE ? { position: 'fixed', left: 0, top: 0, width: '100%', height: SCENE_H } : { position: 'fixed', inset: 0 }}>
      <Canvas
        frameloop={REEL ? 'never' : 'always'}
        shadows={quality !== 'low'}
        dpr={[1, maxDpr]}
        gl={{ preserveDrawingBuffer: REEL, antialias: quality === 'high', powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        camera={{ fov: CODE ? 48 : 55, near: 0.05, far: 2000, position: [26, 46, 118] }}
      >
        <Suspense fallback={null}>
          <World quality={quality} />
        </Suspense>
      </Canvas>
      </div>
      {CODE && <><style>{'html,body,#root{background:#000 !important}'}</style><CodeEditor /></>}
      {REEL ? <ReelOverlay /> : <Overlay quality={quality} />}
    </>
  )
}
