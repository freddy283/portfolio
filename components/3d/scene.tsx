"use client"

import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"
import { Float, Stars, Environment } from "@react-three/drei"
import { FloatingShapes } from "./floating-shapes"
import { ParticleField } from "./particle-field"

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#06b6d4" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#a855f7" />
      
      <Stars 
        radius={100} 
        depth={50} 
        count={3000} 
        factor={4} 
        saturation={0} 
        fade 
        speed={0.5}
      />
      
      <ParticleField />
      
      <Float 
        speed={1.5} 
        rotationIntensity={0.5} 
        floatIntensity={1}
      >
        <FloatingShapes />
      </Float>
      
      <Environment preset="night" />
    </>
  )
}

export function Scene3D() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 30], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  )
}
