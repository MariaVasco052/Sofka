# Conclusiones – Prueba técnica QA Automation

Durante el desarrollo de la prueba técnica se implementaron escenarios automatizados utilizando **Playwright y TypeScript**, distribuidos entre pruebas End-to-End (E2E) y pruebas de API REST.

## Ejercicio 1 – Automatización E2E con SauceDemo

Se automatizó el proceso de compra en SauceDemo, incluyendo la autenticación, selección de dos productos, validación del carrito, diligenciamiento del formulario de compra y finalización del pedido.

Para estructurar la solución se aplicó el patrón **Page Object Model (POM)**, separando los localizadores y las acciones de cada página de los escenarios de prueba. Esto facilita la reutilización del código, su mantenimiento y la escalabilidad de la automatización.

## Ejercicio 2 – Automatización de API REST con Demoblaze

Se implementaron pruebas automatizadas para validar los servicios de registro y autenticación de usuarios mediante peticiones HTTP POST.

Los escenarios contemplaron el registro exitoso de un usuario, el control de registros duplicados, el inicio de sesión con credenciales válidas, el rechazo de contraseñas incorrectas y el intento de autenticación de un usuario inexistente.

Se utilizaron las funcionalidades de API Request de Playwright para enviar las solicitudes y validar los códigos de estado y el contenido de las respuestas.

## Aprendizajes y resultados

Durante el desarrollo se aplicaron conceptos de automatización web y de servicios REST, organización de pruebas, separación de datos de prueba, implementación de aserciones y manejo de tiempos de espera.

La solución permite ejecutar los escenarios E2E y API de forma independiente o conjunta, facilitando su mantenimiento y futura integración en un proceso de integración continua.

**Resultado de ejecución:** 3 escenarios E2E y 5 escenarios API, para un total de 8 pruebas automatizadas.