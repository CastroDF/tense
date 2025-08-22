'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Box, Text } from '@chakra-ui/react'
import { useState, useEffect } from 'react'

interface LoadingAnimationProps {
  onComplete: () => void
}

export default function LoadingAnimation({
  onComplete,
}: LoadingAnimationProps) {
  const letters = ['t', 'e', 'n', 's', 'e']
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Duración total: última letra (1s delay) + 0.8s animación + 0.5s pausa + 0.8s fade out = 3.1s
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(onComplete, 800) // Esperar a que termine el fade out
    }, 3100)

    return () => clearTimeout(timer)
  }, [onComplete])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'white',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box display="flex" alignItems="baseline" gap={1}>
            {letters.map((letter, index) => (
              <motion.div
                key={index}
                initial={{ y: 120, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{
                  type: 'spring',
                  damping: 15,
                  stiffness: 120,
                  duration: 0.8,
                  delay: index * 0.25, // Cada letra aparece 250ms después de la anterior
                }}
                style={{
                  overflow: 'hidden',
                }}
              >
                <Text
                  fontSize={{ base: '4xl', md: '6xl', lg: '8xl' }}
                  fontWeight="bold"
                  color="#7c5cff"
                  lineHeight="1"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="-0.02em"
                >
                  {letter}
                </Text>
              </motion.div>
            ))}
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
