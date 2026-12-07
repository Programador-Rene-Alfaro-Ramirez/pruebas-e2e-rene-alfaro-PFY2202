import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

describe('Componente Navbar', () => {
  test('renderiza el nombre de la agencia y el enlace de navegación', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('TWA a la Chilena')).toBeInTheDocument();
    expect(screen.getByText('Agencia de Viajes')).toBeInTheDocument();

    const navLink = screen.getByRole('link', { name: /Explorar Destinos/i });
    expect(navLink).toBeInTheDocument();
    expect(navLink).toHaveAttribute('href', '/');
    expect(navLink).toHaveClass('active');
  });

  test('no marca como activo el enlace cuando está en otra ruta', () => {
    render(
      <MemoryRouter initialEntries={['/destino/1']}>
        <Navbar />
      </MemoryRouter>
    );

    const navLink = screen.getByRole('link', { name: /Explorar Destinos/i });
    expect(navLink).not.toHaveClass('active');
  });
});