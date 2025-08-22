'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

export default function DiningTable() {
  const meshRef = useRef<Mesh>(null)

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.008
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <group>
        {/* Tablero principal */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3, 0.1, 1.5]} />
          <meshStandardMaterial
            color="#2d3748"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Base de la mesa - estructura central */}
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[0.3, 0.8, 0.3]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Patas de la mesa - diseño moderno en chapa plegada */}
        {/* Pata frontal izquierda */}
        <mesh position={[-1.2, -0.6, 0.6]} rotation={[0, 0, Math.PI / 12]}>
          <boxGeometry args={[0.1, 1.2, 0.1]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Pata frontal derecha */}
        <mesh position={[1.2, -0.6, 0.6]} rotation={[0, 0, -Math.PI / 12]}>
          <boxGeometry args={[0.1, 1.2, 0.1]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Pata trasera izquierda */}
        <mesh position={[-1.2, -0.6, -0.6]} rotation={[0, 0, Math.PI / 12]}>
          <boxGeometry args={[0.1, 1.2, 0.1]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Pata trasera derecha */}
        <mesh position={[1.2, -0.6, -0.6]} rotation={[0, 0, -Math.PI / 12]}>
          <boxGeometry args={[0.1, 1.2, 0.1]} />
          <meshStandardMaterial
            color="#4a5568"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Travesaños laterales - chapa plegada */}
        <mesh position={[-1.2, -0.8, 0]}>
          <boxGeometry args={[0.1, 0.2, 1]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        <mesh position={[1.2, -0.8, 0]}>
          <boxGeometry args={[0.1, 0.2, 1]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Detalle decorativo en el borde del tablero */}
        <mesh position={[0, 0.1, 0.75]}>
          <boxGeometry args={[3, 0.05, 0.05]} />
          <meshStandardMaterial
            color="#7c5cff"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        <mesh position={[0, 0.1, -0.75]}>
          <boxGeometry args={[3, 0.05, 0.05]} />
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
