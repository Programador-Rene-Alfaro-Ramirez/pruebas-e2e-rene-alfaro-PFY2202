# TWA a la Chilena — Agencia de Viajes (PFY2202)

Aplicación web responsiva desarrollada en **React + Vite** para **Desarrollo Frontend II (PFY2202)** en Duoc UC, actualizada en la Semana 7 (*Garantizando la calidad en componentes frontend*) con pruebas unitarias e integradas de alta cobertura y pruebas End-to-End (E2E) con Cypress.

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
- **Testing y calidad:** Jest 29, React Testing Library (`@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`), `jest-fixed-jsdom`, Babel, MSW (`setupServer`) para pruebas unitarias/integración y **Cypress** para pruebas E2E.

## Estructura del proyecto
```text
├── babel.config.cjs        # Configuración de Babel para Jest y Vite (import.meta.env)
├── cypress.config.js       # Configuración de Cypress (baseUrl: http://localhost:5173)
├── jest.config.cjs         # Configuración de Jest, jsdom y recolección de cobertura
├── cypress/
│   ├── e2e/
│   │   └── agencia-viajes.cy.js  # Suite con 4 pruebas E2E de flujos principales
│   ├── fixtures/
│   └── support/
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
git clone https://github.com/Programador-Rene-Alfaro-Ramirez/pruebas-e2e-rene-alfaro-PFY2202.git
cd pruebas-e2e-rene-alfaro-PFY2202

# 2. Instalar dependencias
npm install

# 3. Ejecutar servidor de desarrollo
npm run dev
```

## Pruebas unitarias y cobertura de código
El proyecto cuenta con **10 suites de pruebas (30 tests)** que validan servicios, componentes e interacciones complejas utilizando **Jest**, **React Testing Library** y **MSW**:

- **Servicios (`src/services/travelApi.test.js`):** formateo de moneda CLP, peticiones REST (`fetchDestinos`, `fetchDestinoPorId`), caché en memoria, consultas GraphQL (`fetchOpcionesDestinoGraphQL`) y manejo de errores HTTP 404/500 y de negocio.
- **Componentes (`src/components/*.test.jsx`):** renderizado condicional, enlaces de navegación, estados de carga/error/vacío y eventos de selección/reintento en `Navbar`, `StatusMessage`, `DestinationCard`, `FlightCard` y `HotelCard`.
- **Páginas y aplicación (`src/pages/*.test.jsx`, `src/App.test.jsx`):** flujos completos en `HomePage` (carga desde MSW, filtrado por búsqueda y región, actualización de catálogo y recuperación tras fallo 500), detalle y planificación en `DestinationDetail` (carga GraphQL, selección de vuelo/hotel, cálculo de noches y presupuesto, filtro de disponibilidad, recarga y manejo de errores), ruta 404 en `NotFoundPage` y renderizado general en `App`.

### Comandos de testing unitario
```bash
# Ejecutar todas las pruebas unitarias
npm test

# Ejecutar pruebas y generar reporte de cobertura
npm test -- --coverage
```

### Resultados de cobertura obtenidos
| Métrica | Cobertura obtenida | Mínimo requerido | Estado |
| :--- | :---: | :---: | :---: |
| **Sentencias (`Stmts`)** | **97.40%** | 60% | Cumplido |
| **Ramas (`Branch`)** | **84.35%** | — | Cumplido |
| **Funciones (`Funcs`)** | **100.00%** | 60% | Cumplido |
| **Líneas (`Lines`)** | **98.63%** | 60% | Cumplido |

## Pruebas End-to-End (E2E) con Cypress
Se implementaron **4 pruebas E2E** en `cypress/e2e/agencia-viajes.cy.js` que simulan los flujos principales de un usuario real en el navegador:

1. **Catálogo, filtrado y búsqueda:** valida la carga inicial desde MSW, filtrado por región (`Sudamérica`), búsqueda sin resultados (estado vacío) y restablecimiento de filtros.
2. **Navegación a detalle y retorno:** ingresa al primer destino disponible, verifica la carga de vuelos y hoteles, y regresa al catálogo principal.
3. **Planificación de viaje y presupuesto:** activa el filtro de solo disponibles, selecciona un vuelo y un hotel, comprueba el cálculo del presupuesto estimado en el resumen y limpia la selección.
4. **Actualización y navegación global:** actualiza el catálogo en inicio, recarga las opciones GraphQL dentro de un destino y vuelve al inicio desde la barra de navegación.

### Comandos de testing E2E
```bash
# 1. Levantar la aplicación en una terminal
npm run dev

# 2. En una segunda terminal, abrir Cypress en modo interactivo
npx cypress open

# O ejecutar las pruebas E2E por consola (modo headless)
npx cypress run
```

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
