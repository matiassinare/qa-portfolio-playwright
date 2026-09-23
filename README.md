# QA Portfolio — Playwright + TypeScript

Suite E2E de ejemplo para mostrar estructura y estilo de trabajo en automatización: Page Object Model, TypeScript y CI con GitHub Actions.

Corre contra [saucedemo.com](https://www.saucedemo.com), un sitio público pensado para practicar QA.

## Stack

- Playwright + TypeScript
- Patrón Page Object Model (`/pages`)
- CI en GitHub Actions, corre en cada push/PR y publica el reporte HTML como artifact

## Casos cubiertos

- Login: credenciales válidas, inválidas y usuario bloqueado
- Carrito: agregar productos, verificar contenido, validar orden de precios

## Correr localmente

```bash
npm install
npx playwright install --with-deps
npm test
npm run report
```
