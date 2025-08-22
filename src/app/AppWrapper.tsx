'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LoadingAnimation from './components/LoadingAnimation'

interface AppWrapperProps {
  children: React.ReactNode
}

export function AppWrapper({ children }: AppWrapperProps) {
  const [showLoading, setShowLoading] = useState(true)

  const handleLoadingComplete = () => {
    setShowLoading(false)
  }

  return (
    <>
      <AnimatePresence>
        {showLoading && <LoadingAnimation onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showLoading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: showLoading ? 0 : 0.3 }}
        style={{
          position: showLoading ? 'fixed' : 'relative',
          top: 0,
          left: 0,
          width: '100%',
          height: showLoading ? '100vh' : 'auto',
          overflow: showLoading ? 'hidden' : 'visible',
        }}
      >
        {children}
      </motion.div>
    </>
  )
}
