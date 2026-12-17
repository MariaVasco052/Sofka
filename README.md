# Prueba Técnica QA Automation – Sofka

## 1. Descripción

Este proyecto contiene la automatización de pruebas funcionales para dos aplicaciones: SauceDemo, mediante pruebas End-to-End (E2E), y Demoblaze, mediante pruebas de API REST.

La solución fue desarrollada utilizando Playwright y TypeScript, aplicando buenas prácticas de organización, reutilización de código y validación de resultados.

## 2. Tecnologías utilizadas

- Node.js
- TypeScript
- Playwright Test 1.66.0
- IntelliJ IDEA
- Git y GitHub

## 3. Estructura del proyecto

```text
Sofka/
├── pages/
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── test-data/
│   ├── api-users.ts
│   └── users.ts
├── tests/
│   ├── api/
│   │   └── demoblaze.api.spec.ts
│   └── e2e/
│       └── saucedemo.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```

## 4. Ejercicio 1 – Automatización E2E de SauceDemo

**Aplicación:** https://www.saucedemo.com/

Se implementaron tres escenarios:

- E2E-001: Completar el flujo de compra de dos productos.
- E2E-002: Iniciar sesión con credenciales válidas.
- E2E-003: Agregar dos productos al carrito y verificar su contenido.

Se utilizó el patrón Page Object Model (POM) para separar los elementos y acciones de la interfaz de usuario de la lógica de los escenarios de prueba.

## 5. Ejercicio 2 – Automatización API de Demoblaze

**API:** https://api.demoblaze.com/

Se implementaron 5 escenarios:

- API-001: Registrar un usuario nuevo.
- API-002: Intentar registrar un usuario existente.
- API-003: Iniciar sesión con credenciales válidas y validar la generación del token de autenticación.
- API-004: Intentar iniciar sesión con usuario valido pero contraseña incorrecta.
- API-005: Intentar iniciar sesión con un usuario inexistente y contraseña incorrecta, validando la respuesta de rechazo del servicio.

Para la automatización se utilizó el cliente HTTP de Playwright (request), mediante peticiones POST.

Se identificaron las entradas de cada servicio (username y password) y se capturaron las salidas mediante los códigos de respuesta HTTP y los cuerpos de respuesta. Se implementaron aserciones para verificar el comportamiento esperado en cada escenario.

## 6. Instalación y configuración

Requisitos previos:

- Node.js
- npm

Clonar el repositorio:

```bash
git clone https://github.com/MariaVasco052/Sofka.git
cd Sofka
```

Instalar dependencias:

```bash
npm install
```

Instalar el navegador Chromium:

```bash
npx playwright install chromium
```

## 7. Ejecución de pruebas

Ejecutar todos los escenarios:

```bash
npm test
```

Ejecutar únicamente las pruebas E2E:

```bash
npm run test:e2e
```

Ejecutar únicamente las pruebas API:

```bash
npm run test:api
```

Visualizar el reporte HTML:

```bash
npm run test:report
```

## 8. Resultados de ejecución

La suite completa fue ejecutada satisfactoriamente:

- Pruebas E2E: 3 aprobadas.
- Pruebas API: 5 aprobadas.
- Total: 8 pruebas aprobadas.
- Pruebas fallidas: 0.

**Resultado final: 8 passed, 0 failed.**