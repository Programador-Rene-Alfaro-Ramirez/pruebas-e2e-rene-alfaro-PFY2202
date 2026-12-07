# TWA a la Chilena — Agencia de Viajes (PFY2202)

Aplicación web responsiva desarrollada en **React + Vite** para **Desarrollo Frontend II (PFY2202)** en Duoc UC, actualizada en la Semana 6 (*Desarrollando y ejecutando pruebas unitarias*) con una suite de pruebas automatizadas y cobertura de código.

Permite explorar destinos nacionales e internacionales, revisar sus actividades populares y planificar un viaje consultando vuelos, hoteles, fechas, precios en CLP y disponibilidad.

## Enlace en vivo (GitHub Pages)
- **Demo desplegada:** [https://programador-rene-alfaro-ramirez.github.io/viajes-rene-alfaro-PFY2202/](https://programador-rene-alfaro-ramirez.github.io/viajes-rene-alfaro-PFY2202/)

## Arquitectura y tecnologías utilizadas
- **Frontend:** React 19, Vite, JavaScript (ES6+), HTML5 y CSS3 responsivo (Grid, Flexbox y Media Queries).
- **Enrutamiento:** React Router (`HashRouter`) con vistas de catálogo (`/`), detalle de destino (`/destino/:id`) y manejo de rutas inexistentes (`*`).
- **Backend Mock (MSW - Mock Service Worker):**
  - **API REST Mock:** `GET /api/destinos` y `GET /api/destinos/:id` para listar destinos, país, región y actividades populares.
  - **API GraphQL Mock:** `POST /graphql` (operación `GetOpcionesDestino`) para consultar vuelos y hoteles por destino con precios, fechas y disponibilidad.
- **Manejo de estado y optimización:** `useState` y `useEffect` con estados de carga, manejo de errores con reintento, caché en memoria y cancelación de solicitudes con `AbortController`.
- **Testing y calidad:** Jest 29, React Testing Library (`@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`), `jest-fixed-jsdom`, Babel y MSW (`setupServer`) para interceptar peticiones REST y GraphQL en pruebas unitarias y de integración.

## Estructura del proyecto
```text
├── babel.config.cjs        # Configuración de Babel para Jest y Vite (import.meta.env)
├── jest.config.cjs         # Configuración de Jest, jsdom y recolección de cobertura
└── src/
    ├── components/         # Navbar, DestinationCard, FlightCard, HotelCard, StatusMessage (+ *.test.jsx)
    ├── mocks/              # data.js, handlers.js (REST + GraphQL), browser.js, server.js, fileMock.js
    ├── pages/              # HomePage, DestinationDetail, NotFoundPage (+ *.test.jsx)
    ├── services/           # travelApi.js (fetch REST/GraphQL, caché y formateo CLP) + travelApi.test.js
    ├── styles/             # main.css (diseño responsivo con paleta TWA)
    ├── App.jsx             # Configuración de React Router (+ App.test.jsx)
    ├── main.jsx            # Inicialización de MSW y montaje de React
    └── setupTests.js       # Configuración global de jest-dom y ciclo de vida del servidor MSW
```

## Instalación y ejecución local
```bash
# 1. Clonar el repositorio
git clone [https://github.com/Programador-Rene-Alfaro-Ramirez/pruebas-unitarias-rene-alfaro-PFY2202.git](https://github.com/Programador-Rene-Alfaro-Ramirez/pruebas-unitarias-rene-alfaro-PFY2202.git)
cd pruebas-unitarias-rene-alfaro-PFY2202

# 2. Instalar dependencias
npm install

# 3. Ejecutar servidor de desarrollo
npm run dev
```

## Pruebas unitarias y cobertura de código
El proyecto cuenta con **9 suites de pruebas (25 tests)** que validan servicios, componentes e interacciones complejas utilizando **Jest**, **React Testing Library** y **MSW**:

- **Servicios (`src/services/travelApi.test.js`):** formateo de moneda CLP, peticiones REST (`fetchDestinos`, `fetchDestinoPorId`), caché en memoria, consultas GraphQL (`fetchOpcionesDestinoGraphQL`) y manejo de errores HTTP 404/500 y de negocio.
- **Componentes (`src/components/*.test.jsx`):** renderizado condicional, enlaces de navegación, estados de carga/error/vacío y eventos de selección/reintento en `Navbar`, `StatusMessage`, `DestinationCard`, `FlightCard` y `HotelCard`.
- **Páginas y aplicación (`src/pages/*.test.jsx`, `src/App.test.jsx`):** flujos completos en `HomePage` (carga desde MSW, filtrado por búsqueda y región, actualización de catálogo y recuperación tras fallo 500), ruta 404 en `NotFoundPage` y renderizado general en `App`.

### Comandos de testing
```bash
# Ejecutar todas las pruebas unitarias
npm test

# Ejecutar pruebas y generar reporte de cobertura
npm run test:coverage
```

### Resultados de cobertura obtenidos
| Métrica | Cobertura obtenida | Mínimo requerido | Estado |
| :--- | :---: | :---: | :---: |
| **Sentencias (`Stmts`)** | **55.84%** | 50% | Cumplido |
| **Ramas (`Branch`)** | **57.14%** | — | Cumplido |
| **Funciones (`Funcs`)** | **58.00%** | 50% | Cumplido |
| **Líneas (`Lines`)** | **57.53%** | 50% | Cumplido |

## Despliegue en GitHub Pages
```bash
npm run deploy
```

## Pruebas de compatibilidad multi-navegador
Se verificó el correcto funcionamiento de la interfaz responsiva, navegación con React Router e intercepción de peticiones REST y GraphQL (MSW) en los siguientes navegadores:

| Navegador | Plataforma | REST (Destinos) | GraphQL (Vuelos/Hoteles) | React Router | Responsividad | Consola sin errores |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Microsoft Edge** | Windows (Escritorio / DevTools Móvil) | OK | OK | OK | OK | OK |
| **Google Chrome** | Windows (Escritorio / DevTools Móvil) | OK | OK | OK | OK | OK |
| **Mozilla Firefox** | Windows (Escritorio / Vista Adaptable) | OK | OK | OK | OK | OK |

## Autor
- **René Alfaro Ramírez** — Desarrollo Frontend II (`PFY2202`)