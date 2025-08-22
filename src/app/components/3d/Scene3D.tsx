'use client'

import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { Suspense } from 'react'
import { Box } from '@chakra-ui/react'

interface Scene3DProps {
  children: React.ReactNode
  height?: string
}

export default function Scene3D({ children, height = '250px' }: Scene3DProps) {
  return (
    <Box h={height} w="100%" borderRadius="md" overflow="hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{
          background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
        }}
      >
        <Suspense fallback={null}>
          {/* Iluminación */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <directionalLight position={[-10, -10, -5]} intensity={0.5} />
          <pointLight position={[0, 5, 0]} intensity={0.5} color="#7c5cff" />

          {/* Entorno */}
          <Environment preset="city" />

          {/* Contenido 3D */}
          {children}

          {/* Controles (opcional, deshabilitado por defecto) */}
          {/* <OrbitControls enableZoom={false} enablePan={false} /> */}
        </Suspense>
      </Canvas>
    </Box>
  )
}
