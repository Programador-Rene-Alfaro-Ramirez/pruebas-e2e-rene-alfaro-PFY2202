import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HotelCard from './HotelCard';

const hotelDisponible = {
  id: 'h1',
  nombre: 'Hotel Desierto Real',
  estrellas: 4,
  ubicacion: 'Centro',
  fechaCheckIn: '2026-12-10',
  fechaCheckOut: '2026-12-15',
  precioNoche: 85000,
  disponible: true,
};

describe('Componente HotelCard', () => {
  test('renderiza hotel disponible y llama a onSelect al hacer clic', async () => {
    const user = userEvent.setup();
    const onSelect = jest.fn();

    render(
      <HotelCard
        hotel={hotelDisponible}
        seleccionado={false}
        onSelect={onSelect}
      />
    );

    expect(screen.getByText('Hotel Desierto Real')).toBeInTheDocument();
    expect(screen.getByText(/★★★★/)).toBeInTheDocument();
    expect(screen.getByText('Disponible')).toBeInTheDocument();
    expect(screen.getByText(/85\.000/)).toBeInTheDocument();

    const boton = screen.getByRole('button', { name: /Seleccionar/i });
    await user.click(boton);

    expect(onSelect).toHaveBeenCalledWith(hotelDisponible);
  });

  test('muestra texto "Quitar hotel" cuando está seleccionado', () => {
    render(
      <HotelCard
        hotel={hotelDisponible}
        seleccionado={true}
        onSelect={jest.fn()}
      />
    );

    expect(screen.getByRole('button', { name: /Quitar hotel/i })).toBeInTheDocument();
  });

  test('deshabilita el botón cuando no hay habitaciones disponibles', () => {
    const hotelAgotado = { ...hotelDisponible, disponible: false };

    render(
      <HotelCard
        hotel={hotelAgotado}
        seleccionado={false}
        onSelect={jest.fn()}
      />
    );

    expect(screen.getByText('Sin habitaciones')).toBeInTheDocument();
    const boton = screen.getByRole('button', { name: /Agotado/i });
    expect(boton).toBeDisabled();
  });
});