'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

export default function ShoeTotem() {
  const meshRef = useRef<Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      {/* Base del totem */}
      <group>
        {/* Base rectangular */}
        <mesh position={[0, -1, 0]}>
          <boxGeometry args={[2, 0.2, 1]} />
          <meshStandardMaterial
            color="#2d3748"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Columna principal */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.3, 2, 0.3]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Estantes para zapatillas - superior */}
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[1.5, 0.1, 0.8]} />
          <meshStandardMaterial
            color="#2d3748"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Estantes para zapatillas - medio */}
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[1.5, 0.1, 0.8]} />
          <meshStandardMaterial
            color="#2d3748"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Estantes para zapatillas - inferior */}
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[1.5, 0.1, 0.8]} />
          <meshStandardMaterial
            color="#2d3748"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Detalles decorativos - barras laterales */}
        <mesh position={[-0.6, 0.2, 0]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[0.05, 1.2, 0.05]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        <mesh position={[0.6, 0.2, 0]} rotation={[0, 0, -Math.PI / 6]}>
          <boxGeometry args={[0.05, 1.2, 0.05]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>
    </mesh>
  )
}
