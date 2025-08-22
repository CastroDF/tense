'use client'

import { ChakraProvider, extendTheme } from '@chakra-ui/react'
import { ThemeProvider } from 'next-themes'

const theme = extendTheme({
  colors: {
    brand: {
      50: '#f7f5ff',
      100: '#ebe5ff',
      200: '#d4ccff',
      300: '#b9a8ff',
      400: '#9a7aff',
      500: '#7c5cff', // Lavanda principal
      600: '#6b46c1',
      700: '#553c9a',
      800: '#44337a',
      900: '#322659',
    },
    gray: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717',
    },
  },
  fonts: {
    heading: 'Inter, sans-serif',
    body: 'Inter, sans-serif',
  },
  styles: {
    global: {
      body: {
        bg: 'white',
        color: 'gray.800',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: '500',
        borderRadius: '8px',
      },
      variants: {
        solid: {
          bg: 'gray.900',
          color: 'white',
          _hover: {
            bg: 'gray.800',
          },
        },
        outline: {
          borderColor: 'gray.200',
          color: 'gray.700',
          _hover: {
            bg: 'gray.50',
          },
        },
      },
    },
  },
})

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <ChakraProvider theme={theme}>{children}</ChakraProvider>
    </ThemeProvider>
  )
}
