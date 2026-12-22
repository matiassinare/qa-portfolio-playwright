# QA Portfolio: Playwright + TypeScript

[![Playwright Tests](https://github.com/matiassinare/qa-portfolio-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/matiassinare/qa-portfolio-playwright/actions/workflows/playwright.yml)

Suite de tests E2E y de API contra dos sitios públicos para practicar testing: [Sauce Demo](https://www.saucedemo.com) y [Restful Booker](https://restful-booker.herokuapp.com).

## Qué cubre

| Área | Casos |
| --- | --- |
| Login | Ingreso válido, credenciales inválidas, usuario bloqueado, campos vacíos, acceso sin sesión |
| Carrito | Agregar y quitar productos, contenido del carrito, orden por precio |
| Checkout | Compra completa, cálculo del total, código postal obligatorio |
| API | Crear y consultar, modificar, rechazo sin token, eliminar |

## Cómo correrlo

```bash
npm ci
npx playwright install --with-deps chromium
npm test
```

También se puede correr por separado con `npm run test:ui` o `npm run test:api`. El reporte se abre con `npm run report`.

## Estructura

```
pages/       Page Objects de Sauce Demo
fixtures/    Preparación de cada test: login, token y datos de la API
tests/ui/    Tests E2E
tests/api/   Tests de API
```

## Decisiones

- **Fixtures en lugar de `beforeEach` repetidos:** cada test pide lo que necesita y arranca con el login o la reserva ya listos.
- **Tests independientes:** cada test de API crea su reserva y la borra al terminar, así corren en paralelo sin pisarse.
- **Selectores `data-test`:** no dependen de estilos ni de la estructura del HTML.
- **Un reintento solo en CI:** los sitios son externos y pueden fallar por red. En local no hay reintentos, para que un test inestable se note.

## CI

GitHub Actions corre los tests en cada push y pull request a `master`, y guarda el reporte HTML como artifact.
