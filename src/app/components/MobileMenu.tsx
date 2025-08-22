'use client'

import {
  VStack,
  Text,
  IconButton,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
} from '@chakra-ui/react'
import { HamburgerIcon } from '@chakra-ui/icons'

interface MobileMenuProps {
  onNavigate: (section: string) => void
}

export default function MobileMenu({ onNavigate }: MobileMenuProps) {
  const { isOpen, onOpen, onClose } = useDisclosure()

  const handleNavigate = (section: string) => {
    onNavigate(section)
    onClose()
  }

  return (
    <>
      <IconButton
        display={{ base: 'block', md: 'none' }}
        aria-label="Open menu"
        icon={<HamburgerIcon />}
        variant="ghost"
        onClick={onOpen}
      />

      <Drawer isOpen={isOpen} placement="right" onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>
            <Text fontSize="xl" fontWeight="bold" color="brand.500">
              tense
            </Text>
          </DrawerHeader>

          <DrawerBody>
            <VStack spacing={6} align="start" mt={8}>
              <Text
                cursor="pointer"
                fontSize="lg"
                _hover={{ color: 'brand.500' }}
                onClick={() => handleNavigate('hero')}
              >
                Inicio
              </Text>
              <Text
                cursor="pointer"
                fontSize="lg"
                _hover={{ color: 'brand.500' }}
                onClick={() => handleNavigate('services')}
              >
                Qué hacemos
              </Text>
              <Text
                cursor="pointer"
                fontSize="lg"
                _hover={{ color: 'brand.500' }}
                onClick={() => handleNavigate('projects')}
              >
                Proyectos
              </Text>
              <Text
                cursor="pointer"
                fontSize="lg"
                _hover={{ color: 'brand.500' }}
                onClick={() => handleNavigate('contact')}
              >
                Contacto
              </Text>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  )
}
