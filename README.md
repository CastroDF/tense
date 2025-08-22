# Tense - Landing Page

Landing page moderna y minimalista para Tense, empresa especializada en diseño y fabricación de mobiliario en chapa plegada.

## 🚀 Stack Tecnológico

- **Next.js 15** - Framework React con SSR/SSG
- **React 19** - Librería principal
- **TypeScript 5** - Tipado estático
- **Chakra UI 2** - Sistema de componentes UI
- **Framer Motion 12** - Animaciones
- **React Icons 5** - Iconografía
- **next-themes** - Modo oscuro/claro
- **Three.js + React Three Fiber** - Renderizado 3D
- **@react-three/drei** - Utilidades 3D

### Herramientas de Desarrollo

- **ESLint 9** - Linter
- **Prettier 3** - Formatter
- **Husky 9** - Git hooks
- **lint-staged 15** - Lint en archivos staged

## 🎨 Diseño

### Estética

- Diseño minimalista y profesional
- Inspirado en marcas nórdicas (Müller Van Severen, Frama)
- Colores neutros (blanco, gris claro, negro)
- Acentos en lavanda (#7c5cff)

### Responsive

- Optimizado para desktop y mobile
- Navegación responsive con menú hamburguesa en móviles
- Grillas adaptativas

## 📋 Estructura de la Página

### 1. Header Fijo

- Logo tipográfico "tense"
- Menú de navegación: Inicio | Qué hacemos | Proyectos | Contacto
- Menú móvil con drawer lateral

### 2. Hero Section

- Imagen fullscreen con mobiliario
- Headline principal
- CTA "Ver proyectos" con scroll suave

### 3. Sección "Qué hacemos"

- Grid de 4 columnas (responsive)
- Servicios principales:
  - Diseño y cálculo
  - Mobiliario a medida
  - Ambientaciones comerciales
  - Terminaciones personalizadas

### 4. Proyectos Destacados

- Galería con modelos 3D interactivos que rotan automáticamente
- Tres productos principales: Totem para zapatillas, Mesa de comedor, Campana de cocina industrial
- Modal con detalles del proyecto y vista 3D ampliada
- Información de materiales y dimensiones

### 5. Contacto

- CTA final personalizado
- Botones de WhatsApp y Email

## 🛠️ Instalación y Uso

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Formateo y Linting

```bash
npm run format      # Formatear código
npm run lint        # Revisar linting
npm run lint:fix    # Corregir linting automáticamente
```

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── Scene3D.tsx        # Escena 3D con iluminación
│   │   │   ├── ShoeTotem.tsx      # Modelo 3D del totem
│   │   │   ├── DiningTable.tsx    # Modelo 3D de la mesa
│   │   │   └── KitchenHood.tsx    # Modelo 3D de la campana
│   │   ├── LoadingAnimation.tsx   # Animación de carga inicial
│   │   ├── ScrollToSection.tsx    # Hook para navegación suave
│   │   └── MobileMenu.tsx         # Menú móvil
│   ├── AppWrapper.tsx             # Wrapper que maneja la animación de carga
│   ├── layout.tsx                 # Layout principal
│   ├── page.tsx                   # Página principal
│   ├── providers.tsx              # Proveedores (Chakra UI, themes)
│   └── globals.css                # Estilos globales
```

## 🎯 Características

### Navegación

- Scroll suave entre secciones
- Navegación fija con backdrop blur
- Menú móvil responsivo

### Modelos 3D Interactivos

- **Totem para zapatillas**: Display modular con estantes rotativos y detalles en lavanda
- **Mesa de comedor**: Diseño minimalista con patas anguladas y estructura en chapa plegada
- **Campana de cocina industrial**: Con luces LED integradas, panel de control y sistema de ventilación
- Rotación automática suave y realista
- Iluminación profesional con múltiples fuentes de luz
- Materiales metálicos con acabados realistas y reflejos

### Animaciones

- **Animación de carga inicial** - Logo "tense" con letras apareciendo una por una desde abajo
- Fade-in en hero section
- Scroll-triggered animations con Framer Motion
- Hover effects en cards y botones
- Objetos 3D con rotación automática en tiempo real

### UX/UI

- Tipografía Inter para máxima legibilidad
- Espaciado generoso y uso estratégico del espacio en blanco
- Transiciones suaves en todas las interacciones

## 🎨 Tema y Colores

### Paleta de Colores

```scss
// Lavanda (Brand)
--brand-50: #f7f5ff --brand-500: #7c5cff // Color principal
  --brand-600: #6b46c1 // Grises
  --gray-50: #fafafa --gray-800: #262626 --gray-900: #171717;
```

## 📱 Responsividad

### Breakpoints

- **Base (Mobile)**: < 768px
- **MD (Tablet)**: 768px - 1024px
- **LG (Desktop)**: > 1024px

### Adaptaciones Mobile

- Header con menú hamburguesa
- Grid de servicios en una columna
- Galería de proyectos en una columna
- Botones de contacto stack vertical

## 🔧 Configuración de Desarrollo

### ESLint

Configurado con reglas de Next.js y mejores prácticas de React.

### Prettier

- Sin semicolons
- Comillas simples
- Trailing commas en ES5
- Ancho de línea: 80 caracteres

### Git Hooks

- **pre-commit**: Ejecuta linting y formateo automático
- Solo en archivos staged para mejor performance

## 🚀 Deploy

La aplicación está optimizada para deploy en:

- **Vercel** (recomendado para Next.js)
- **Netlify**
- **AWS Amplify**

### Variables de Entorno

No requiere variables de entorno para funcionar básicamente.

## 📞 Contacto y Soporte

Para consultas sobre el desarrollo o modificaciones del proyecto, contactar al equipo de desarrollo.

---

**Tense** - Soluciones en chapa plegada para estudios, marcas y espacios comerciales.
