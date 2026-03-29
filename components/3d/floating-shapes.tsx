"use client"

import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

function FloatingShape({
  geometry,
  position,
  color,
  scale = 1,
  rotationSpeed = 0.01,
}: {
  geometry: THREE.BufferGeometry
  position: [number, number, number]
  color: string
  scale?: number
  rotationSpeed?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const initialY = position[1]
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += rotationSpeed
      meshRef.current.rotation.y += rotationSpeed * 1.5
      meshRef.current.position.y = initialY + Math.sin(state.clock.elapsedTime * 0.5) * 0.5
      
      // Mouse interaction
      const mouseX = state.pointer.x * 2
      const mouseY = state.pointer.y * 2
      meshRef.current.position.x = position[0] + mouseX * 0.3
      meshRef.current.position.z = position[2] + mouseY * 0.3
    }
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <primitive object={geometry} attach="geometry" />
      <meshBasicMaterial 
        color={color} 
        wireframe 
        transparent 
        opacity={0.15}
      />
    </mesh>
  )
}

export function FloatingShapes() {
  const octahedronGeometry = new THREE.OctahedronGeometry(3, 0)
  const icosahedronGeometry = new THREE.IcosahedronGeometry(2.5, 0)
  const torusGeometry = new THREE.TorusGeometry(2.5, 0.8, 8, 6)
  const dodecahedronGeometry = new THREE.DodecahedronGeometry(2, 0)
  const tetrahedronGeometry = new THREE.TetrahedronGeometry(3, 0)

  return (
    <group>
      <FloatingShape
        geometry={octahedronGeometry}
        position={[-15, 5, -10]}
        color="#06b6d4"
        scale={1.5}
        rotationSpeed={0.008}
      />
      <FloatingShape
        geometry={icosahedronGeometry}
        position={[18, -3, -12]}
        color="#a855f7"
        scale={1.3}
        rotationSpeed={0.012}
      />
      <FloatingShape
        geometry={torusGeometry}
        position={[-8, -8, -8]}
        color="#10b981"
        scale={1.2}
        rotationSpeed={0.006}
      />
      <FloatingShape
        geometry={dodecahedronGeometry}
        position={[12, 8, -15]}
        color="#f97316"
        scale={1.4}
        rotationSpeed={0.01}
      />
      <FloatingShape
        geometry={tetrahedronGeometry}
        position={[5, -10, -10]}
        color="#06b6d4"
        scale={1.1}
        rotationSpeed={0.015}
      />
      <FloatingShape
        geometry={octahedronGeometry}
        position={[-20, -5, -20]}
        color="#a855f7"
        scale={0.8}
        rotationSpeed={0.02}
      />
      <FloatingShape
        geometry={icosahedronGeometry}
        position={[25, 3, -18]}
        color="#10b981"
        scale={0.9}
        rotationSpeed={0.018}
      />
    </group>
  )
}
