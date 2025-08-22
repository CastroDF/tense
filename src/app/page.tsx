'use client'

import {
  Box,
  Container,
  Flex,
  Text,
  Button,
  VStack,
  HStack,
  SimpleGrid,
  Card,
  CardBody,
  Image,
  Heading,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
} from '@chakra-ui/react'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { useScrollToSection } from './components/ScrollToSection'
import MobileMenu from './components/MobileMenu'
import Scene3D from './components/3d/Scene3D'
import ShoeTotem from './components/3d/ShoeTotem'
import DiningTable from './components/3d/DiningTable'
import KitchenHood from './components/3d/KitchenHood'

const MotionBox = motion(Box)

interface Project {
  id: number
  title: string
  component: string
  description: string
  materials: string
  dimensions: string
}

export default function Home() {
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const scrollToSection = useScrollToSection()

  const projects = [
    {
      id: 1,
      title: 'Totem para zapatillas',
      component: 'ShoeTotem',
      description:
        'Display modular para exhibición de calzado en locales comerciales',
      materials: 'Chapa de acero 2mm, pintura en polvo negro mate',
      dimensions: '150cm x 80cm x 40cm',
    },
    {
      id: 2,
      title: 'Mesa de comedor',
      component: 'DiningTable',
      description: 'Mesa de diseño minimalista con estructura en chapa plegada',
      materials: 'Chapa de acero 3mm, acabado metalizado',
      dimensions: '300cm x 150cm x 75cm',
    },
    {
      id: 3,
      title: 'Campana de cocina industrial',
      component: 'KitchenHood',
      description:
        'Campana extractora para cocinas profesionales con iluminación LED',
      materials:
        'Chapa de acero inoxidable 1.5mm, sistema de filtrado integrado',
      dimensions: '240cm x 120cm x 60cm',
    },
  ]

  const services = [
    {
      title: 'Diseño y cálculo',
      description:
        'Desarrollo y cálculo estructural aplicado a tu proyecto específico',
    },
    {
      title: 'Mobiliario a medida',
      description: 'Fabricación de piezas únicas adaptadas a cada espacio',
    },
    {
      title: 'Ambientaciones comerciales',
      description: 'Equipamiento completo para locales y espacios de trabajo',
    },
    {
      title: 'Terminaciones personalizadas',
      description: 'Amplia gama de acabados y colores para cada proyecto',
    },
  ]

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    onOpen()
  }

  const render3DComponent = (componentName: string) => {
    switch (componentName) {
      case 'ShoeTotem':
        return <ShoeTotem />
      case 'DiningTable':
        return <DiningTable />
      case 'KitchenHood':
        return <KitchenHood />
      default:
        return <ShoeTotem />
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box
        position="fixed"
        top={0}
        left={0}
        right={0}
        bg="white"
        borderBottom="1px"
        borderColor="gray.200"
        zIndex={1000}
        py={4}
      >
        <Container maxW="7xl">
          <Flex justify="space-between" align="center">
            <Text fontSize="2xl" fontWeight="bold" color="brand.500">
              tense
            </Text>
            <HStack spacing={8} display={{ base: 'none', md: 'flex' }}>
              <Text
                cursor="pointer"
                _hover={{ color: 'brand.500' }}
                onClick={() => scrollToSection('hero')}
              >
                Inicio
              </Text>
              <Text
                cursor="pointer"
                _hover={{ color: 'brand.500' }}
                onClick={() => scrollToSection('services')}
              >
                Qué hacemos
              </Text>
              <Text
                cursor="pointer"
                _hover={{ color: 'brand.500' }}
                onClick={() => scrollToSection('projects')}
              >
                Proyectos
              </Text>
              <Text
                cursor="pointer"
                _hover={{ color: 'brand.500' }}
                onClick={() => scrollToSection('contact')}
              >
                Contacto
              </Text>
            </HStack>
            <MobileMenu onNavigate={scrollToSection} />
          </Flex>
        </Container>
      </Box>

      {/* Hero Section */}
      <MotionBox
        id="hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        h="100vh"
        position="relative"
        display="flex"
        alignItems="center"
        justifyContent="center"
        bg="gray.100"
      >
        {/* Background Image */}
        <Image
          src="/hero-background.png"
          alt="Mobiliario Tense - Chapa plegada"
          objectFit="cover"
          w="100%"
          h="100%"
          position="absolute"
          top={0}
          left={0}
        />

        {/* Subtle dark overlay */}
        <Box
          position="absolute"
          top={0}
          left={0}
          w="100%"
          h="100%"
          bg="blackAlpha.300"
          zIndex={1}
        />
        <Container maxW="7xl" position="relative" zIndex={10}>
          <VStack spacing={6} textAlign="center" color="white">
            <Heading
              as="h1"
              size="2xl"
              fontWeight="300"
              lineHeight="shorter"
              maxW="800px"
            >
              Soluciones en chapa plegada para estudios, marcas y espacios
              comerciales
            </Heading>
            <Button
              size="lg"
              bg="white"
              color="gray.800"
              _hover={{ bg: 'gray.100' }}
              px={8}
              onClick={() => scrollToSection('projects')}
            >
              Ver proyectos
            </Button>
          </VStack>
        </Container>
      </MotionBox>

      {/* Qué hacemos */}
      <Box id="services" py={20} bg="white">
        <Container maxW="7xl">
          <VStack spacing={16}>
            <Heading as="h2" size="xl" textAlign="center" color="gray.800">
              Qué hacemos
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={8}>
              {services.map((service, index) => (
                <MotionBox
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <VStack align="start" spacing={4}>
                    <Heading as="h3" size="md" color="gray.800">
                      {service.title}
                    </Heading>
                    <Text color="gray.600" fontSize="sm">
                      {service.description}
                    </Text>
                  </VStack>
                </MotionBox>
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* Proyectos destacados */}
      <Box id="projects" py={20} bg="gray.50">
        <Container maxW="7xl">
          <VStack spacing={16}>
            <Heading as="h2" size="xl" textAlign="center" color="gray.800">
              Proyectos destacados
            </Heading>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
              {projects.map((project, index) => (
                <MotionBox
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  cursor="pointer"
                  onClick={() => handleProjectClick(project)}
                >
                  <Card
                    _hover={{ transform: 'translateY(-4px)' }}
                    transition="all 0.3s"
                  >
                    <Scene3D height="250px">
                      {render3DComponent(project.component)}
                    </Scene3D>
                    <CardBody>
                      <Heading as="h3" size="md" mb={2}>
                        {project.title}
                      </Heading>
                      <Text color="gray.600" fontSize="sm">
                        {project.description}
                      </Text>
                    </CardBody>
                  </Card>
                </MotionBox>
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* Contacto */}
      <Box id="contact" py={20} bg="white">
        <Container maxW="7xl">
          <VStack spacing={12}>
            <VStack spacing={4} textAlign="center">
              <Heading as="h2" size="xl" color="gray.800">
                ¿Tenés un proyecto en mente?
              </Heading>
              <Text fontSize="lg" color="gray.600">
                Contanos tu idea.
              </Text>
            </VStack>
            <HStack spacing={6}>
              <Button
                leftIcon={<FaWhatsapp />}
                bg="green.500"
                color="white"
                _hover={{ bg: 'green.600' }}
                size="lg"
              >
                WhatsApp
              </Button>
              <Button
                leftIcon={<FaEnvelope />}
                variant="outline"
                size="lg"
                _hover={{ bg: 'gray.50' }}
              >
                Email
              </Button>
            </HStack>
          </VStack>
        </Container>
      </Box>

      {/* Modal para proyectos */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{selectedProject?.title}</ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            {selectedProject && (
              <VStack spacing={4} align="start">
                <Scene3D height="300px">
                  {render3DComponent(selectedProject.component)}
                </Scene3D>
                <Text>{selectedProject.description}</Text>
                <Box>
                  <Text fontWeight="bold">Materiales:</Text>
                  <Text color="gray.600">{selectedProject.materials}</Text>
                </Box>
                <Box>
                  <Text fontWeight="bold">Dimensiones:</Text>
                  <Text color="gray.600">{selectedProject.dimensions}</Text>
                </Box>
              </VStack>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  )
}
