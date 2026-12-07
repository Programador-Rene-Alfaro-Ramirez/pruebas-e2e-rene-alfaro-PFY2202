import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FlightCard from './FlightCard';

const vueloDisponible = {
  id: 'v1',
  aerolinea: 'LATAM',
  origen: 'Santiago',
  escalas: 'Directo',
  fechaSalida: '2026-12-10',
  fechaRegreso: '2026-12-15',
  precio: 120000,
  disponible: true,
};

describe('Componente FlightCard', () => {
  test('renderiza vuelo disponible y llama a onSelect al hacer clic', async () => {
    const user = userEvent.setup();
    const onSelect = jest.fn();

    render(
      <FlightCard
        vuelo={vueloDisponible}
        seleccionado={false}
        onSelect={onSelect}
      />
    );

    expect(screen.getByText('LATAM')).toBeInTheDocument();
    expect(screen.getByText('Disponible')).toBeInTheDocument();
    expect(screen.getByText(/120\.000/)).toBeInTheDocument();

    const boton = screen.getByRole('button', { name: /Seleccionar/i });
    await user.click(boton);

    expect(onSelect).toHaveBeenCalledWith(vueloDisponible);
  });

  test('muestra texto "Quitar vuelo" cuando está seleccionado', () => {
    render(
      <FlightCard
        vuelo={vueloDisponible}
        seleccionado={true}
        onSelect={jest.fn()}
      />
    );

    expect(screen.getByRole('button', { name: /Quitar vuelo/i })).toBeInTheDocument();
  });

  test('deshabilita el botón cuando el vuelo está agotado', () => {
    const vueloAgotado = { ...vueloDisponible, disponible: false };

    render(
      <FlightCard
        vuelo={vueloAgotado}
        seleccionado={false}
        onSelect={jest.fn()}
      />
    );

    expect(screen.getByText('Agotado')).toBeInTheDocument();
    const boton = screen.getByRole('button', { name: /Sin cupos/i });
    expect(boton).toBeDisabled();
  });
});