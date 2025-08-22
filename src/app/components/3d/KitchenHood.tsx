'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

export default function KitchenHood() {
  const meshRef = useRef<Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.012
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <group>
        {/* Cuerpo principal de la campana - forma trapezoidal */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[1.2, 0.8, 0.6, 8]} />
          <meshStandardMaterial
            color="#2d3748"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Parte superior - conexión al ducto */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 0.4, 8]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Ducto de salida */}
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.6, 8]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Filtros inferiores - rejillas */}
        <mesh position={[0, -0.25, 0]}>
          <boxGeometry args={[1.8, 0.1, 1.2]} />
          <meshStandardMaterial
            color="#1a202c"
            metalness={0.7}
            roughness={0.4}
          />
        </mesh>

        {/* Luces LED integradas */}
        <mesh position={[-0.4, -0.28, 0]}>
          <boxGeometry args={[0.3, 0.05, 0.05]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
            emissive="#7c5cff"
            emissiveIntensity={0.3}
          />
        </mesh>

        <mesh position={[0.4, -0.28, 0]}>
          <boxGeometry args={[0.3, 0.05, 0.05]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
            emissive="#7c5cff"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Soportes laterales - chapa plegada */}
        <mesh position={[-0.9, 0.3, 0.4]} rotation={[0, 0, Math.PI / 8]}>
          <boxGeometry args={[0.1, 0.8, 0.1]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0.9, 0.3, 0.4]} rotation={[0, 0, -Math.PI / 8]}>
          <boxGeometry args={[0.1, 0.8, 0.1]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[-0.9, 0.3, -0.4]} rotation={[0, 0, Math.PI / 8]}>
          <boxGeometry args={[0.1, 0.8, 0.1]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <mesh position={[0.9, 0.3, -0.4]} rotation={[0, 0, -Math.PI / 8]}>
          <boxGeometry args={[0.1, 0.8, 0.1]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Panel de control */}
        <mesh position={[0.6, -0.15, -0.5]}>
          <boxGeometry args={[0.3, 0.2, 0.1]} />
          <meshStandardMaterial
            color="#1a202c"
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        {/* Botones del panel */}
        <mesh position={[0.55, -0.15, -0.45]}>
          <cylinderGeometry args={[0.03, 0.03, 0.02, 8]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
            emissive="#7c5cff"
            emissiveIntensity={0.2}
          />
        </mesh>

        <mesh position={[0.65, -0.15, -0.45]}>
          <cylinderGeometry args={[0.03, 0.03, 0.02, 8]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
            emissive="#7c5cff"
            emissiveIntensity={0.2}
          />
        </mesh>

        {/* Detalles de ventilación */}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh
            key={i}
            position={[0, -0.1, 0]}
            rotation={[0, (Math.PI * 2 * i) / 6, 0]}
          >
            <mesh position={[0.7, 0, 0]}>
              <boxGeometry args={[0.05, 0.05, 0.02]} />
              <meshStandardMaterial
                color="#4a5568"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </mesh>
        ))}
      </group>
    </mesh>
  )
}
