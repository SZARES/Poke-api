# PokéAPI Explorer 🚀

PokéAPI Explorer es una aplicación web moderna, responsiva e interactiva diseñada en React, Vite y TypeScript, que consume la API de **PokéAPI** para catalogar y explorar las especies de Pokémon con una experiencia de usuario (UX) premium.

## 🎯 Características Principales

- **Carrusel de Pokémon Destacados**: Un carrusel animado en la parte superior que presenta Pokémon populares/legendarios con auto-play inteligente (pausado en hover) y fondos dinámicos basados en el color de su especie.
- **Paginación Numérica Interactiva**: Navegación fluida por la lista de especies de Pokémon con soporte para puntos suspensivos (`...`) en rangos de páginas grandes.
- **Buscador Integrado**: Permite buscar cualquier Pokémon por su nombre o ID de la Pokédex Nacional, cargando directamente su tarjeta.
- **Detalle Inmersivo**: Panel detallado del Pokémon seleccionado con:
  - Descripción de la Pokédex oficial (con preferencia en español y fallback a inglés).
  - Estadísticas base con barras de progreso de colores dinámicos (según el valor de la estadística).
  - Datos físicos (peso y altura formateados) y habilidades (incluyendo etiquetas de habilidad oculta).
  - **Línea Evolutiva Completa**: Resuelve recursivamente la cadena de evolución del Pokémon seleccionado y precarga las imágenes de cada etapa evolutiva.
- **Modo Claro / Oscuro**: Selector de tema de alta fidelidad que se adapta automáticamente a la preferencia del sistema operativo y guarda la elección del usuario de forma persistente en `localStorage`.
- **Esqueletos de Carga (Skeletons)**: Transiciones suaves mediante componentes placeholders durante la carga de datos.

## 🛠️ Tecnologías y Librerías Utilizadas

- **React 19 & Vite 8**: Entorno de desarrollo ultrarrápido con Hot Module Replacement (HMR).
- **TypeScript**: Estricto tipado estático para garantizar la confiabilidad y mantenibilidad de la aplicación.
- **Tailwind CSS v4**: El nuevo compilador CSS optimizado, con variables HSL para transiciones de temas dinámicos y personalización animada.
- **Axios**: Cliente HTTP robusto con configuración centralizada para consumir la PokéAPI de manera eficiente.
- **React Router DOM v7**: Enrutamiento declarativo limpio para la navegación entre el catálogo (`/`) y los detalles (`/pokemon/:name`).
- **React Icons**: Colección de iconos modernos y responsivos (Io5).

## 📂 Estructura del Proyecto

La estructura del código sigue el patrón de **Arquitectura Limpia** separando responsabilidades:

```text
src/
├── api/          # Instancia base configurada de Axios (pokeApi.ts)
├── assets/       # Activos estáticos
├── components/   # Componentes de interfaz de usuario reutilizables (PokeCard, PokeCarousel, PokeDetail, Pagination, Loading)
├── hooks/        # Lógica de estado reutilizable (usePokemon.ts con almacenamiento en caché en memoria)
├── pages/        # Vistas completas de la aplicación (Home, Detail)
├── service/      # Servicios de llamada a la PokéAPI (pokeService.ts)
├── types/        # Modelos e interfaces de TypeScript (pokemon.ts)
├── utils/        # Funciones auxiliares y mapeos de temas visuales (helpers.ts)
├── App.tsx       # Enrutador principal y configuración global del tema
└── main.tsx      # Punto de entrada de la aplicación
```

## 🧠 Decisiones de Arquitectura y Rendimiento

1. **Caché en Memoria (Module-Level Caching)**: Para evitar peticiones redundantes a la PokéAPI al paginar de ida y vuelta o re-visitar detalles, el custom hook `usePokemon` almacena en memoria caché los datos de las páginas consultadas y la información de tarjetas. La carga de páginas previamente visitadas es instantánea (0ms).
2. **Consultas en Paralelo (`Promise.all`)**: Al cargar una página, se obtienen las especies del catálogo y, posteriormente, se consultan los detalles individuales y de especie en paralelo. Esto reduce sustancialmente el tiempo de carga total.
3. **Mapeo de Colores Temáticos**: Se desarrolló un helper (`helpers.ts`) que mapea dinámicamente las categorías de color oficiales de PokéAPI (`green`, `red`, `blue`, etc.) y los tipos de Pokémon (`grass`, `fire`, `water`, etc.) a paletas de colores HSL suaves y accesibles que se integran de forma natural con el diseño oscuro/claro.

## 🚀 Instalación y Uso Local

Sigue estos pasos para clonar y ejecutar el proyecto en tu máquina local:

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd poke-api
```

### 2. Instalar dependencias
Este proyecto utiliza `npm` (o puedes usar `bun` si lo tienes instalado):
```bash
npm install
```

### 3. Iniciar el servidor de desarrollo
Ejecuta el siguiente comando para levantar el servidor local:
```bash
npm run dev
```
Abre tu navegador y entra en la dirección [http://localhost:5173](http://localhost:5173).

### 4. Construir para producción
Para compilar una versión optimizada de producción:
```bash
npm run build
```
Para probar la compilación de producción localmente:
```bash
npm run preview
```
