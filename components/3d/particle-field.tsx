"use client"

import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

export function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null)
  const particleCount = 3000

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)

    const palette = [
      new THREE.Color("#06b6d4"),
      new THREE.Color("#a855f7"),
      new THREE.Color("#f97316"),
      new THREE.Color("#10b981"),
      new THREE.Color("#ffffff"),
    ]

    for (let i = 0; i < particleCount; i++) {
      // Spiral galaxy distribution
      const arm = (i % 3) * ((Math.PI * 2) / 3)
      const r = 5 + Math.pow(Math.random(), 0.4) * 60
      const spin = r * 0.35
      const angle = Math.random() * Math.PI * 2 + spin + arm
      const scatter = (Math.random() - 0.5) * (r * 0.3)

      positions[i * 3] = Math.cos(angle) * r + scatter
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8
      positions[i * 3 + 2] = Math.sin(angle) * r + scatter

      const color = palette[Math.floor(Math.random() * palette.length)]
      const mix = r / 60
      colors[i * 3] = color.r + (1 - color.r) * mix * 0.5
      colors[i * 3 + 1] = color.g + (1 - color.g) * mix * 0.5
      colors[i * 3 + 2] = color.b + (1 - color.b) * mix * 0.5

      sizes[i] = Math.random() * 1.5 + 0.3
    }

    return { positions, colors, sizes }
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      const time = state.clock.elapsedTime
      pointsRef.current.rotation.y = time * 0.03 + state.pointer.x * 0.1
      pointsRef.current.rotation.x = time * 0.015 + state.pointer.y * 0.05
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={particleCount}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={particleCount}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
