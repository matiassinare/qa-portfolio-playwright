import { test, expect, PASSWORD } from '../../fixtures/ui';

test.describe('Login', () => {
  test('permite ingresar con credenciales válidas', async ({ page, loginPage }) => {
    await loginPage.login('standard_user', PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
  });

  const invalidCases = [
    { name: 'contraseña incorrecta', user: 'standard_user', password: 'clave_incorrecta', error: 'do not match' },
    { name: 'usuario bloqueado', user: 'locked_out_user', password: PASSWORD, error: 'locked out' },
    { name: 'usuario vacío', user: '', password: PASSWORD, error: 'Username is required' },
    { name: 'contraseña vacía', user: 'standard_user', password: '', error: 'Password is required' },
  ];

  for (const { name, user, password, error } of invalidCases) {
    test(`rechaza el ingreso: ${name}`, async ({ loginPage }) => {
      await loginPage.login(user, password);

      await expect(loginPage.errorMessage).toContainText(error);
    });
  }

  test('no permite entrar al inventario sin sesión', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');

    await expect(loginPage.errorMessage).toContainText('when you are logged in');
  });
});
