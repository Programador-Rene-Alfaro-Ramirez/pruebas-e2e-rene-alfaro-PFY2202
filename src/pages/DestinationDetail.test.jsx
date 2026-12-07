import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import DestinationDetail from './DestinationDetail';
import {
  fetchDestinoPorId,
  fetchOpcionesDestinoGraphQL,
} from '../services/travelApi';

jest.mock('../services/travelApi', () => ({
  fetchDestinoPorId: jest.fn(),
  fetchOpcionesDestinoGraphQL: jest.fn(),
  formatCLP: (valor) => `$${Number(valor).toLocaleString('es-CL')}`,
}));

jest.mock('../components/FlightCard', () => function MockFlightCard({ vuelo, seleccionado, onSelect }) {
  return (
    <div data-testid={`flight-${vuelo.id}`}>
      <span>{vuelo.aerolinea}</span>
      <button type="button" onClick={() => onSelect(vuelo)}>
        {seleccionado ? 'Quitar vuelo' : 'Seleccionar vuelo'}
      </button>
    </div>
  );
});

jest.mock('../components/HotelCard', () => function MockHotelCard({ hotel, seleccionado, onSelect }) {
  return (
    <div data-testid={`hotel-${hotel.id}`}>
      <span>{hotel.nombre}</span>
      <button type="button" onClick={() => onSelect(hotel)}>
        {seleccionado ? 'Quitar hotel' : 'Seleccionar hotel'}
      </button>
    </div>
  );
});

const destinoMock = {
  id: 'san-pedro',
  ciudad: 'San Pedro de Atacama',
  pais: 'Chile',
  region: 'Norte',
  descripcion: 'Desierto y salares impresionantes.',
  imagen: '/san-pedro.jpg',
  actividadesPopulares: ['Valle de la Luna', 'Géisers del Tatio'],
};

const opcionesMock = {
  vuelos: [
    {
      id: 'v1',
      aerolinea: 'LATAM',
      fechaSalida: '2026-12-10',
      fechaRegreso: '2026-12-15',
      precio: 150000,
      disponible: true,
    },
    {
      id: 'v2',
      aerolinea: 'SKY',
      fechaSalida: '2026-12-11',
      fechaRegreso: '2026-12-16',
      precio: 120000,
      disponible: false,
    },
  ],
  hoteles: [
    {
      id: 'h1',
      nombre: 'Hotel Desierto',
      fechaCheckIn: '2026-12-10',
      fechaCheckOut: '2026-12-13',
      precioNoche: 50000,
      disponible: true,
    },
    {
      id: 'h2',
      nombre: 'Hostal Oasis',
      fechaCheckIn: '2026-12-10',
      fechaCheckOut: '2026-12-10',
      precioNoche: 30000,
      disponible: false,
    },
  ],
};

function renderDetalle(ruta = '/destino/san-pedro') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <Routes>
        <Route path="/destino/:id" element={<DestinationDetail />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('DestinationDetail', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('muestra estado de carga y luego renderiza el destino, vuelos y hoteles', async () => {
    fetchDestinoPorId.mockResolvedValueOnce(destinoMock);
    fetchOpcionesDestinoGraphQL.mockResolvedValueOnce(opcionesMock);

    renderDetalle();

    expect(
      screen.getByText(/Consultando vuelos y hoteles disponibles vía API GraphQL/i)
    ).toBeInTheDocument();

    expect(await screen.findByRole('heading', { name: /San Pedro de Atacama, Chile/i })).toBeInTheDocument();
    expect(screen.getByText('Desierto y salares impresionantes.')).toBeInTheDocument();
    expect(screen.getByText('✓ Valle de la Luna')).toBeInTheDocument();
    expect(screen.getByText('Vuelos disponibles (2)')).toBeInTheDocument();
    expect(screen.getByText('Hoteles recomendados (2)')).toBeInTheDocument();
  });

  test('permite seleccionar, deseleccionar y limpiar vuelo y hotel calculando presupuesto', async () => {
    const user = userEvent.setup();
    fetchDestinoPorId.mockResolvedValueOnce(destinoMock);
    fetchOpcionesDestinoGraphQL.mockResolvedValueOnce(opcionesMock);

    renderDetalle();

    await screen.findByText('Vuelos disponibles (2)');

    const botonesVuelo = screen.getAllByRole('button', { name: 'Seleccionar vuelo' });
    const botonesHotel = screen.getAllByRole('button', { name: 'Seleccionar hotel' });

    // Seleccionar vuelo y hotel (3 noches * 50.000 = 150.000 + 150.000 = 300.000)
    await user.click(botonesVuelo[0]);
    expect(screen.getByLabelText('Resumen de planificación de viaje')).toBeInTheDocument();
    expect(screen.getByText(/Aún no seleccionado/i)).toBeInTheDocument();

    await user.click(botonesHotel[0]);
    expect(screen.getByText(/Hotel Desierto \(3 noches\)/i)).toBeInTheDocument();
    expect(screen.getByText('$300.000')).toBeInTheDocument();

    // Deseleccionar vuelo
    await user.click(screen.getByRole('button', { name: 'Quitar vuelo' }));
    expect(screen.getByText('$150.000')).toBeInTheDocument();

    // Limpiar selección completa
    await user.click(screen.getByRole('button', { name: 'Limpiar selección' }));
    expect(screen.queryByLabelText('Resumen de planificación de viaje')).not.toBeInTheDocument();

    // Hotel con misma fecha checkIn/checkOut debe calcular 1 noche mínimo
    await user.click(botonesHotel[1]);
    expect(screen.getByText(/Hostal Oasis \(1 noches\)/i)).toBeInTheDocument();
  });

  test('filtra solo opciones disponibles y muestra mensaje vacío si no hay resultados', async () => {
    const user = userEvent.setup();
    fetchDestinoPorId.mockResolvedValueOnce(destinoMock);
    fetchOpcionesDestinoGraphQL.mockResolvedValueOnce({
      vuelos: [opcionesMock.vuelos[1]],
      hoteles: [opcionesMock.hoteles[1]],
    });

    renderDetalle();

    await screen.findByText('Vuelos disponibles (1)');

    const checkbox = screen.getByRole('checkbox', {
      name: /Mostrar solo vuelos y hoteles disponibles/i,
    });
    await user.click(checkbox);

    expect(screen.getByText('No hay vuelos disponibles con el filtro actual.')).toBeInTheDocument();
    expect(screen.getByText('No hay hoteles disponibles con el filtro actual.')).toBeInTheDocument();
  });

  test('recarga las opciones GraphQL al hacer clic en el botón de recarga', async () => {
    const user = userEvent.setup();
    fetchDestinoPorId.mockResolvedValue(destinoMock);
    fetchOpcionesDestinoGraphQL.mockResolvedValue(opcionesMock);

    renderDetalle();

    await screen.findByText('Vuelos disponibles (2)');

    await user.click(screen.getByRole('button', { name: /Recargar opciones GraphQL/i }));

    await waitFor(() => {
      expect(fetchDestinoPorId).toHaveBeenCalledTimes(2);
      expect(fetchOpcionesDestinoGraphQL).toHaveBeenCalledWith(
        'san-pedro',
        expect.objectContaining({ forceRefresh: true })
      );
    });
  });

  test('muestra mensaje de error si falla la carga y permite reintentar', async () => {
    const user = userEvent.setup();
    fetchDestinoPorId.mockRejectedValueOnce(new Error('Fallo de conexión'));
    fetchOpcionesDestinoGraphQL.mockResolvedValueOnce(opcionesMock);

    renderDetalle();

    expect(await screen.findByText('Fallo de conexión')).toBeInTheDocument();

    fetchDestinoPorId.mockResolvedValueOnce(destinoMock);
    fetchOpcionesDestinoGraphQL.mockResolvedValueOnce(opcionesMock);

    const botonReintentar = screen.getByRole('button');
    await user.click(botonReintentar);

    expect(await screen.findByRole('heading', { name: /San Pedro de Atacama, Chile/i })).toBeInTheDocument();
  });
});