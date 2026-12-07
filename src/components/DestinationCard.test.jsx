import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DestinationCard from './DestinationCard';

const destinoMock = {
  id: 'san-pedro',
  ciudad: 'San Pedro de Atacama',
  pais: 'Chile',
  region: 'Norte Grande',
  descripcion: 'Desierto más árido del mundo y cielos estrellados.',
  imagen: '/san-pedro.jpg',
  actividadesPopulares: ['Valle de la Luna', 'Géisers del Tatio'],
};

describe('Componente DestinationCard', () => {
  test('muestra la información del destino, actividades y enlace al detalle', () => {
    render(
      <MemoryRouter>
        <DestinationCard destino={destinoMock} />
      </MemoryRouter>
    );

    expect(screen.getByText('San Pedro de Atacama')).toBeInTheDocument();
    expect(screen.getByText('Chile')).toBeInTheDocument();
    expect(screen.getByText('Norte Grande')).toBeInTheDocument();
    expect(screen.getByText('Valle de la Luna')).toBeInTheDocument();
    expect(screen.getByText('Géisers del Tatio')).toBeInTheDocument();

    const imagen = screen.getByAltText('Vista de San Pedro de Atacama, Chile');
    expect(imagen).toHaveAttribute('src', '/san-pedro.jpg');

    const link = screen.getByRole('link', { name: /Ver vuelos y hoteles/i });
    expect(link).toHaveAttribute('href', '/destino/san-pedro');
  });
});