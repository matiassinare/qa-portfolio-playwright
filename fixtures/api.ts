import { test as base, expect, APIRequestContext } from '@playwright/test';

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: { checkin: string; checkout: string };
  additionalneeds?: string;
}

export const newBooking: Booking = {
  firstname: 'Ana',
  lastname: 'Prueba',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-03-01', checkout: '2027-03-05' },
  additionalneeds: 'Desayuno',
};

async function getToken(request: APIRequestContext): Promise<string> {
  const response = await request.post('/auth', {
    data: { username: 'admin', password: 'password123' },
  });
  expect(response.status()).toBe(200);
  const { token } = await response.json();
  expect(token).toBeTruthy();
  return token;
}

interface ApiFixtures {
  authHeaders: { Cookie: string };
  bookingId: number;
}

export const test = base.extend<ApiFixtures>({
  authHeaders: async ({ request }, use) => {
    await use({ Cookie: `token=${await getToken(request)}` });
  },
  bookingId: async ({ request, authHeaders }, use) => {
    const response = await request.post('/booking', { data: newBooking });
    expect(response.status()).toBe(200);
    const { bookingid } = await response.json();
    await use(bookingid);
    await request.delete(`/booking/${bookingid}`, { headers: authHeaders });
  },
});

export { expect };
