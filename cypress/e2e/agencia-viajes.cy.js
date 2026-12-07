describe('Flujos E2E - Agencia de Viajes TWA a la Chilena', () => {
  beforeEach(() => {
    cy.visit('/');
    // Esperar a que carguen los destinos desde MSW
    cy.get('.destinations-grid', { timeout: 10000 }).should('be.visible');
  });

  it('1. Carga el catálogo y permite filtrar por región y búsqueda de texto', () => {
    cy.contains('h1', 'Planifica tu próxima aventura con TWA a la Chilena').should('be.visible');
    cy.get('.destinations-grid > *').should('have.length.greaterThan', 0);

    // Filtrar por región Sudamérica
    cy.get('[aria-label="Filtrar por región"]').contains('button', 'Sudamérica').click();
    cy.get('[aria-label="Filtrar por región"]')
      .contains('button', 'Sudamérica')
      .should('have.class', 'active');

    // Buscar un término sin resultados para validar el estado vacío
    cy.get('#buscador-destinos').type('DestinoInexistenteXYZ');
    cy.contains('No encontramos destinos con esos filtros. Prueba con otra búsqueda o región.').should(
      'be.visible'
    );

    // Limpiar búsqueda y volver a Todas las regiones
    cy.get('#buscador-destinos').clear();
    cy.get('[aria-label="Filtrar por región"]').contains('button', 'Todas').click();
    cy.get('.destinations-grid > *').should('have.length.greaterThan', 0);
  });

  it('2. Navega al detalle de un destino y permite volver al catálogo', () => {
    // Entrar al primer destino disponible en la grilla
    cy.get('.destinations-grid a').first().click();

    // Verificar que cargó la vista de detalle con vuelos y hoteles
    cy.get('.detail-banner', { timeout: 10000 }).should('be.visible');
    cy.contains('h2', /Vuelos disponibles/i).should('be.visible');
    cy.contains('h2', /Hoteles recomendados/i).should('be.visible');

    // Volver al catálogo principal
    cy.contains('a', /Volver a todos los destinos/i).click();
    cy.contains('h1', 'Planifica tu próxima aventura con TWA a la Chilena').should('be.visible');
  });

  it('3. Filtra opciones disponibles, selecciona vuelo y hotel, calcula presupuesto y limpia la selección', () => {
    cy.get('.destinations-grid a').first().click();
    cy.get('.detail-banner', { timeout: 10000 }).should('be.visible');

    // Activar filtro de solo disponibles
    cy.get('.checkbox-filter input[type="checkbox"]').check().should('be.checked');

    // Seleccionar el primer vuelo disponible y el primer hotel disponible
    cy.get('.options-section').eq(0).find('button:not(:disabled)').first().click();
    cy.get('.options-section').eq(1).find('button:not(:disabled)').first().click();

    // Verificar que aparece el resumen del plan de viaje y el presupuesto estimado
    cy.get('aside.trip-summary').should('be.visible');
    cy.contains('Presupuesto estimado').should('be.visible');

    // Limpiar selección y comprobar que el resumen desaparece
    cy.contains('button', 'Limpiar selección').click();
    cy.get('aside.trip-summary').should('not.exist');
  });

it('4. Permite actualizar el catálogo, recargar opciones GraphQL y volver desde la barra de navegación', () => {
    // Actualizar el catálogo en el inicio
    cy.contains('button', 'Actualizar catálogo').click();
    cy.get('.destinations-grid', { timeout: 10000 }).should('be.visible');

    // Entrar al primer destino y recargar opciones GraphQL
    cy.get('.destinations-grid a').first().click();
    cy.get('.detail-banner', { timeout: 10000 }).should('be.visible');
    cy.contains('button', 'Recargar opciones GraphQL').click();
    cy.contains('h2', /Vuelos disponibles/i).should('be.visible');

    // Volver al inicio usando el botón de la barra de navegación
    cy.contains('Explorar Destinos').click();
    cy.contains('h1', 'Planifica tu próxima aventura con TWA a la Chilena').should('be.visible');
  });
  });