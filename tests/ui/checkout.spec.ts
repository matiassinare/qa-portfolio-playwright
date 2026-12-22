import { test, expect } from '../../fixtures/ui';

const customer = { firstName: 'Ana', lastName: 'Prueba', postalCode: '1000' };

test.describe('Checkout', () => {
  test.beforeEach(async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('completa una compra', async ({ checkoutPage, inventoryPage }) => {
    await checkoutPage.fillCustomer(customer);
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('el total es la suma de los productos más impuestos', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomer(customer);
    await expect(checkoutPage.itemPrices).toHaveCount(2);

    const prices = (await checkoutPage.itemPrices.allTextContents()).map((p) => Number(p.replace('$', '')));
    const itemsSum = prices.reduce((sum, price) => sum + price, 0);
    const subtotal = await checkoutPage.getAmount(checkoutPage.subtotalLabel);
    const tax = await checkoutPage.getAmount(checkoutPage.taxLabel);
    const total = await checkoutPage.getAmount(checkoutPage.totalLabel);

    expect(subtotal).toBeCloseTo(itemsSum, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);
  });

  test('exige el código postal', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomer({ ...customer, postalCode: '' });

    await expect(checkoutPage.errorMessage).toContainText('Postal Code is required');
  });
});
