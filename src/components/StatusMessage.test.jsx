import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import StatusMessage from './StatusMessage';

describe('Componente StatusMessage', () => {
  test('muestra el estado de carga por defecto', () => {
    render(<StatusMessage />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText('Cargando información...')).toBeInTheDocument();
  });

  test('muestra un mensaje de error y ejecuta onRetry al hacer clic en Reintentar', async () => {
    const user = userEvent.setup();
    const mockRetry = jest.fn();

    render(
      <StatusMessage
        type="error"
        message="Error de conexión"
        onRetry={mockRetry}
      />
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Ocurrió un problema')).toBeInTheDocument();
    expect(screen.getByText('Error de conexión')).toBeInTheDocument();

    const boton = screen.getByRole('button', { name: /Reintentar/i });
    await user.click(boton);

    expect(mockRetry).toHaveBeenCalledTimes(1);
  });

  test('muestra el estado vacío cuando type no es loading ni error', () => {
    render(<StatusMessage type="empty" />);
    expect(screen.getByText('No se encontraron resultados.')).toBeInTheDocument();
  });
});