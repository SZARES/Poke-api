# PokéAPI Explorer

<p align="center">
  <img src="./public/logo.png" alt="PokéAPI Explorer logo" width="96" height="96" />
</p>

<p align="center">
  <strong>¡Atrapalos a todos… con una UX premium!</strong>
</p>

<p align="center">
  Catálogo interactivo de Pokémon construido con React, Vite y TypeScript.<br />
  Explora especies, busca por nombre o ID, y descubre stats, habilidades y líneas evolutivas.
</p>

<p align="center">
  <a href="#-características">Características</a> ·
  <a href="#-demo-local">Demo local</a> ·
  <a href="#-stack-tecnológico">Stack</a> ·
  <a href="#-arquitectura">Arquitectura</a> ·
  <a href="#-créditos">Créditos</a>
</p>

---

## ¿Qué es esto?

**PokéAPI Explorer** es una Pokédex web moderna, responsive y multilingüe (ES / EN / JA).  
Consume la [PokéAPI](https://pokeapi.co) para ofrecer una experiencia de exploración fluida, con tema claro/oscuro, búsqueda inteligente y detalle inmersivo de cada Pokémon.

> Hecho con cariño por **Bruss Silva** · [SZARES](https://github.com/SZARES)

---

## Características

| Feature | Descripción |
|--------|-------------|
| **Carrusel destacado** | Auto-play de Pokémon legendarios/populares, pausa al hover y fondos dinámicos por color de especie |
| **Catálogo paginado** | Navegación numérica con ellipsis (`…`) en rangos grandes |
| **Búsqueda** | Por nombre (localizado) o ID de la Pokédex Nacional |
| **Detalle inmersivo** | Descripción, stats con barras de color, peso/altura, habilidades y línea evolutiva completa |
| **i18n** | Español, English y 日本語 — UI + nombres oficiales de PokéAPI |
| **Tema claro / oscuro** | Respeta el sistema, se guarda en `localStorage` y evita FOUC |
| **Skeletons** | Placeholders suaves mientras cargan los datos |

---

## Demo local

### Requisitos

- **Node.js** 18+ (recomendado 20+)
- **npm** (o bun / pnpm si preferís)

### Instalación

```bash
# 1. Clonar
git clone https://github.com/SZARES/Poke-api.git
cd Poke-api

# 2. Instalar dependencias
npm i

# 3. Levantar en desarrollo
npm run dev
```

Abrí [http://localhost:5173](http://localhost:5173) y listo.

### Scripts disponibles

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Servidor de desarrollo con HMR (Vite) |
| `npm run build` | Typecheck + build de producción |
| `npm run preview` | Sirve el build de producción localmente |
| `npm run lint` | ESLint sobre todo el proyecto |

---

## Stack tecnológico

### Core

| Librería | Versión | Rol en el proyecto |
|----------|---------|--------------------|
| **[React](https://react.dev)** | 19 | UI y composición de componentes |
| **[React DOM](https://react.dev)** | 19 | Render al DOM (`main.tsx`) |
| **[TypeScript](https://www.typescriptlang.org)** | 6 | Tipado estático en todo el código |
| **[Vite](https://vite.dev)** | 8 | Bundler, dev server y HMR |
| **[Tailwind CSS](https://tailwindcss.com)** | 4 | Estilos utility-first + dark mode |
| **[@tailwindcss/vite](https://tailwindcss.com)** | 4 | Plugin oficial de Tailwind para Vite |

### Datos y navegación

| Librería | Dónde se usa | Para qué |
|----------|--------------|----------|
| **[Axios](https://axios-http.com)** | `src/api/pokeApi.ts` → consumido por `src/service/*` | Cliente HTTP con `baseURL`, timeout y headers hacia PokéAPI |
| **[TanStack React Query](https://tanstack.com/query)** | `src/queryClient.ts`, `src/App.tsx`, hooks en `src/hooks/*` | Caché, estados de carga/error, `useQuery` / `useQueries`, `keepPreviousData` |
| **[React Router DOM](https://reactrouter.com)** | `src/App.tsx`, `src/pages/*`, `src/hooks/usePokemon.ts`, links en cards/carousel/detalle | Rutas `/` y `/pokemon/:name`, `searchParams` (`page`, `q`), navegación con estado |

### UI

| Librería | Dónde se usa | Para qué |
|----------|--------------|----------|
| **[React Icons](https://react-icons.github.io/react-icons/)** (Ionicons 5) | `SearchBar`, `Pagination`, `PokeCarousel`, `PokeDetail`, `Footer`, `ThemeToggle`, `LanguageSelector`, `Detail` | Iconos de búsqueda, flechas, sol/luna, idioma, scroll-to-top |

### Tooling (dev)

| Herramienta | Uso |
|-------------|-----|
| **ESLint** + **typescript-eslint** | Lint de TS/TSX |
| **eslint-plugin-react-hooks** | Reglas de Hooks y React Compiler |
| **eslint-plugin-react-refresh** | Compatibilidad con Fast Refresh de Vite |
| **@vitejs/plugin-react** | JSX transform y Fast Refresh |
| **@types/react** / **@types/react-dom** / **@types/node** | Tipos para el ecosistema |

---

## Arquitectura

El código sigue una **arquitectura limpia por capas**: la UI no habla con HTTP; los hooks orquestan; los services hablan con la API.

```text
src/
├── api/              # Cliente Axios (infraestructura HTTP)
│   └── pokeApi.ts
├── service/          # Llamadas a PokéAPI
│   ├── pokeService.ts
│   └── searchService.ts
├── hooks/            # Lógica de estado y orquestación
│   ├── usePokemon.ts           # Compositor (lista + search + featured)
│   ├── usePokemonList.ts
│   ├── usePokemonSearch.ts
│   ├── useFeaturedPokemon.ts
│   ├── usePokemonDetail.ts
│   ├── useLanguage.ts
│   └── useTheme.ts
├── pages/            # Vistas de ruta
│   ├── Home.tsx
│   └── Detail.tsx
├── components/       # UI reutilizable
│   ├── HomeHeader.tsx / HeaderActions.tsx
│   ├── SearchBar.tsx / PokemonGrid.tsx
│   ├── PokeCard.tsx / PokeCarousel.tsx / PokeDetail.tsx
│   ├── Pagination.tsx / Loading.tsx
│   ├── ThemeToggle.tsx / LanguageSelector.tsx
│   └── Footer.tsx
├── context/          # LanguageProvider
├── i18n/             # Traducciones ES / EN / JA
├── types/            # Modelos TypeScript
├── utils/            # formatters, localization, search, themeMaps…
├── queryClient.ts    # Config global de React Query
├── App.tsx           # Providers + router
└── main.tsx          # Entry point
```

### Flujo de datos (simplificado)

```text
Page (Home / Detail)
    → Hooks (usePokemon*, usePokemonDetail)
        → Services (pokeService / searchService)
            → Axios (pokeApi)
                → https://pokeapi.co/api/v2/
```

### Decisiones clave

1. **React Query como caché de servidor** — evita refetch innecesarios al paginar o volver al detalle.
2. **Hooks por responsabilidad** — lista, búsqueda, destacados y detalle viven en archivos separados; `usePokemon` los compone.
3. **Componentes presentacionales** — cards y carousel reciben props; no leen el router directamente.
4. **i18n propio** — traducciones de UI + nombres/flavor text oficiales de PokéAPI por idioma.
5. **Tema sin FOUC** — script mínimo en `index.html` aplica dark/light antes del primer paint.

---

## Rutas

| Ruta | Página | Descripción |
|------|--------|-------------|
| `/` | `Home` | Catálogo, carrusel, búsqueda y paginación |
| `/pokemon/:name` | `Detail` | Ficha completa del Pokémon |
| `*` | redirect | Cualquier ruta desconocida vuelve a `/` |

Query params en Home:

- `?page=2` — página del catálogo  
- `?q=charizard` — búsqueda activa  

---

## Capturas de la experiencia

La app prioriza:

- **Feedback visual** (skeletons, barras de stats, badges de tipo)
- **Accesibilidad básica** (`aria-label`, contraste en dark mode, `lang` dinámico)
- **Responsive** desde mobile hasta desktop (grid 2 → 6 columnas)

---

## Créditos

### Autor

**Bruss Silva**  
GitHub: [SZARES](https://github.com/SZARES)  
Proyecto: [Poke-api](https://github.com/SZARES/Poke-api)

### Datos

Todos los datos de Pokémon provienen de **[PokéAPI](https://pokeapi.co)** — la API open source más completa del universo Pokémon.  
Sin ellos, esta Pokédex no existiría. ¡Gracias a la comunidad de PokéAPI!

### Recursos visuales

La Pokébola en CSS (logo y watermark decorativo) está inspirada en el CodePen:

- **[Pokeball CSS — chili_design](https://codepen.io/chili_design/pen/GqOVrg)**

Adaptada e integrada al sistema de diseño (tema claro/oscuro, escala en header y footer).

### Agradecimientos del ecosistema

- React & Vite teams  
- TanStack Query  
- Tailwind CSS  
- React Router  
- React Icons  

---

## Licencia y uso

Proyecto personal / prueba técnica con fines educativos y de portfolio.

- Pokémon y sus nombres son marcas de **Nintendo / Creatures Inc. / GAME FREAK**.  
- Este proyecto **no está afiliado** oficialmente a Nintendo ni a The Pokémon Company.  
- Datos vía PokéAPI bajo sus términos de uso.

---

<p align="center">
  <strong>Gotta catch 'em all… with clean code.</strong><br />
  <sub>Hecho con React, Vite, TypeScript y mucho ⚡ por Bruss Silva</sub>
</p>
