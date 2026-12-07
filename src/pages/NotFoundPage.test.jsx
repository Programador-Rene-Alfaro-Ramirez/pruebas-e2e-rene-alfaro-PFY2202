import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';

describe('Página NotFoundPage', () => {
  test('muestra el mensaje 404 y el enlace para volver al catálogo', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/404 · Destino fuera de ruta/i)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /Volver al catálogo de destinos/i });
    expect(link).toHaveAttribute('href', '/');
  });
});