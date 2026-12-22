import { test, expect, newBooking } from '../../fixtures/api';

test.describe('API de reservas', () => {
  test('una reserva creada se puede consultar con los mismos datos', async ({ request, bookingId }) => {
    const response = await request.get(`/booking/${bookingId}`);

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(newBooking);
  });

  test('PATCH modifica solo los campos enviados', async ({ request, bookingId, authHeaders }) => {
    const response = await request.patch(`/booking/${bookingId}`, {
      headers: authHeaders,
      data: { totalprice: 200 },
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ ...newBooking, totalprice: 200 });
  });

  test('no permite modificar una reserva sin token', async ({ request, bookingId }) => {
    const response = await request.patch(`/booking/${bookingId}`, { data: { totalprice: 1 } });

    expect(response.status()).toBe(403);
  });

  test('una reserva eliminada deja de existir', async ({ request, bookingId, authHeaders }) => {
    const deleted = await request.delete(`/booking/${bookingId}`, { headers: authHeaders });
    expect(deleted.ok()).toBeTruthy();

    const response = await request.get(`/booking/${bookingId}`);
    expect(response.status()).toBe(404);
  });
});
