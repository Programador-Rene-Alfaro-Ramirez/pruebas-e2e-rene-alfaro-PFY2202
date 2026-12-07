import { render, screen } from '@testing-library/react';
import App from './App';

describe('Componente App', () => {
  test('renderiza el layout principal con Navbar, HomePage y footer', async () => {
    render(<App />);

    expect(
      screen.getByText(/Planifica tu próxima aventura con TWA a la Chilena/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Backend simulado con MSW \(API REST \+ API GraphQL\)/i)
    ).toBeInTheDocument();

    // Esperamos a que resuelva la carga inicial de HomePage
    const links = await screen.findAllByRole('link', { name: /Ver vuelos y hoteles/i });
    expect(links.length).toBeGreaterThan(0);
  });
});