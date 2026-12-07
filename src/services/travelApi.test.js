import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import {
  formatCLP,
  fetchDestinos,
  fetchDestinoPorId,
  fetchOpcionesDestinoGraphQL,
} from './travelApi';

describe('Servicio travelApi', () => {
  describe('formatCLP', () => {
    test('formatea montos numéricos a pesos chilenos sin decimales', () => {
      const resultado = formatCLP(150000);
      expect(resultado).toContain('150.000');
      expect(resultado).toContain('$');
    });
  });

  describe('fetchDestinos (REST)', () => {
    test('obtiene la lista de destinos desde MSW correctamente', async () => {
      const destinos = await fetchDestinos({ forceRefresh: true });
      expect(Array.isArray(destinos)).toBe(true);
      expect(destinos.length).toBeGreaterThan(0);
      expect(destinos[0]).toHaveProperty('id');
    });

    test('retorna los datos desde caché cuando forceRefresh es false', async () => {
      const primeraLlamada = await fetchDestinos({ forceRefresh: true });
      const segundaLlamada = await fetchDestinos();
      expect(segundaLlamada).toEqual(primeraLlamada);
    });

    test('lanza error cuando el servidor responde con fallo 500', async () => {
      server.use(
        http.get('/api/destinos', () => {
          return HttpResponse.json({ message: 'Error interno' }, { status: 500 });
        })
      );

      await expect(fetchDestinos({ forceRefresh: true })).rejects.toThrow(
        'Error REST (500): No se pudieron cargar los destinos.'
      );
    });
  });

  describe('fetchDestinoPorId (REST)', () => {
    test('obtiene el detalle de un destino existente por su ID', async () => {
      const destinos = await fetchDestinos({ forceRefresh: true });
      const idValido = destinos[0].id;

      const detalle = await fetchDestinoPorId(idValido, { forceRefresh: true });
      expect(detalle.id).toBe(idValido);
    });

    test('lanza error 404 si el destino no existe', async () => {
      await expect(
        fetchDestinoPorId('id-inexistente', { forceRefresh: true })
      ).rejects.toThrow('No encontramos el destino solicitado (404).');
    });
  });

  describe('fetchOpcionesDestinoGraphQL (GraphQL)', () => {
    test('obtiene vuelos y hoteles para un destino válido', async () => {
      const destinos = await fetchDestinos({ forceRefresh: true });
      const idValido = destinos[0].id;

      const opciones = await fetchOpcionesDestinoGraphQL(idValido, {
        forceRefresh: true,
      });

      expect(opciones).toHaveProperty('vuelos');
      expect(opciones).toHaveProperty('hoteles');
      expect(Array.isArray(opciones.vuelos)).toBe(true);
      expect(Array.isArray(opciones.hoteles)).toBe(true);
    });

    test('lanza error cuando GraphQL devuelve errores de negocio', async () => {
      await expect(
        fetchOpcionesDestinoGraphQL('destino-falso', { forceRefresh: true })
      ).rejects.toThrow('No existen vuelos ni hoteles para el destino "destino-falso"');
    });

    test('lanza error de red cuando el endpoint GraphQL falla con 500', async () => {
      server.use(
        http.post('/graphql', () => {
          return HttpResponse.json({ message: 'Fallo GraphQL' }, { status: 500 });
        })
      );

      await expect(
        fetchOpcionesDestinoGraphQL('cualquier-id', { forceRefresh: true })
      ).rejects.toThrow('Error de red GraphQL (500).');
    });
  });
});