import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import HomePage from './HomePage';

describe('Página HomePage', () => {
  test('muestra mensaje de error si falla la API y permite reintentar con éxito', async () => {
    const user = userEvent.setup();

    server.use(
      http.get('/api/destinos', () => {
        return HttpResponse.json({ message: 'Fallo temporal' }, { status: 500 });
      })
    );

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/Error REST \(500\): No se pudieron cargar los destinos\./i)
    ).toBeInTheDocument();

    // Restauramos los handlers normales de MSW y probamos el botón Reintentar
    server.resetHandlers();
    const botonReintentar = screen.getByRole('button', { name: /Reintentar/i });
    await user.click(botonReintentar);

    const links = await screen.findAllByRole('link', { name: /Ver vuelos y hoteles/i });
    expect(links.length).toBeGreaterThan(0);
  });

  test('carga los destinos desde MSW y permite filtrar por búsqueda y por región', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    // Esperamos a que carguen las tarjetas de destinos
    const tarjetasIniciales = await screen.findAllByRole('link', {
      name: /Ver vuelos y hoteles/i,
    });
    expect(tarjetasIniciales.length).toBeGreaterThan(0);

    // Filtrar por texto sin resultados para validar el estado vacío
    const buscador = screen.getByLabelText(/Buscar por ciudad, país o actividad/i);
    await user.type(buscador, 'ciudad-que-no-existe-123');

    expect(
      screen.getByText(/No encontramos destinos con esos filtros/i)
    ).toBeInTheDocument();

    // Limpiar búsqueda y probar filtro de región
    await user.clear(buscador);
    const botonEuropa = screen.getByRole('button', { name: 'Europa' });
    await user.click(botonEuropa);
    expect(botonEuropa).toHaveClass('active');

    // Volver a "Todas" y probar el botón "Actualizar catálogo"
    await user.click(screen.getByRole('button', { name: 'Todas' }));
    const botonActualizar = screen.getByRole('button', { name: /Actualizar catálogo/i });
    await user.click(botonActualizar);

    await waitFor(() => {
      expect(
        screen.getAllByRole('link', { name: /Ver vuelos y hoteles/i }).length
      ).toBeGreaterThan(0);
    });
  });
});