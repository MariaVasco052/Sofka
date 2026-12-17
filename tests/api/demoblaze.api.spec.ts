import { test, expect } from '@playwright/test';
import { apiUser } from '../../test-data/api-users';

test.describe('Demoblaze - Pruebas API', () => {

    test('API-001 - Registrar un usuario nuevo', async ({ request }) => {

        const response = await request.post(
            'https://api.demoblaze.com/signup',
            {
                data: {
                    username: apiUser.username,
                    password: apiUser.password
                }
            }
        );

        const responseBody = await response.json();

        console.log('Status:', response.status());
        console.log('Response:', responseBody);

        expect(response.status()).toBe(200);
        expect(responseBody).toBe('');
    });

    test('API-002 - Intentar registrar un usuario existente', async ({ request }) => {

        const response = await request.post(
            'https://api.demoblaze.com/signup',
            {
                data: {
                    username: apiUser.username,
                    password: apiUser.password
                }
            }
        );

        const responseBody = await response.json();

        console.log('Status:', response.status());
        console.log('Response:', responseBody);

        expect(response.status()).toBe(200);
        expect(responseBody).toHaveProperty(
            'errorMessage',
            'This user already exist.'
        );
    });

    test('API-003 - Iniciar sesión con credenciales válidas', async ({ request }) => {

        const response = await request.post(
            'https://api.demoblaze.com/login',
            {
                data: {
                    username: apiUser.username,
                    password: apiUser.password
                }
            }
        );

        const responseBody = await response.text();

        console.log('Status:', response.status());
        console.log('Response:', responseBody);

        expect(response.status()).toBe(200);
        expect(responseBody).toContain('Auth_token:');

        const authToken = responseBody.replace('Auth_token:', '').trim();

        expect(authToken.length).toBeGreaterThan(0);
    });

    test('API-004 - Iniciar sesión con credenciales incorrectas', async ({ request }) => {

        const response = await request.post(
            'https://api.demoblaze.com/login',
            {
                data: {
                    username: apiUser.username,
                    password: 'PasswordIncorrecta123'
                }
            }
        );

        const responseBody = await response.text();

        console.log('Status:', response.status());
        console.log('Response:', responseBody);

        expect(response.status()).toBe(200);
        expect(responseBody).toContain('Wrong password.');
    });

    test('API-005 - Iniciar sesión con usuario y contraseña incorrectos', async ({ request }) => {

        const response = await request.post(
            'https://api.demoblaze.com/login',
            {
                data: {
                    username: 'usuario_inexistente_98765',
                    password: 'PasswordIncorrecta123'
                }
            }
        );

        const responseBody = await response.text();

        console.log('Status:', response.status());
        console.log('Response:', responseBody);

        expect(response.status()).toBe(200);
        expect(responseBody).toContain('User does not exist.');
    });

});