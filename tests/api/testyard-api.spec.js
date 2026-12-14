
const { test, expect } = require('@playwright/test');
const sandboxId = process.env.TESTYARD_SANDBOX_ID;
// Prueba para verificar que la API de TestYard esté funcionando.
test('TY-API-01 - Health Check', async ({ request }) => {

    // Realizar una solicitud GET al endpoint de salud.
    const response = await request.get('https://testyard.onrender.com/api/health');

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que la API indique que funciona correctamente.
    expect(body.success).toBe(true);
    expect(body.data.status).toBe('ok');

});


// Prueba para verificar que la API permita consultar los usuarios.
test('TY-API-02 - List Users', async ({ request }) => {

    // Consultar la lista de usuarios.
    const response = await request.get('https://testyard.onrender.com/api/users', {
        headers: {
            'X-Sandbox': sandboxId
        }
    });

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que la respuesta sea exitosa.
    expect(body.success).toBe(true);

    // Verificar que exista una lista de usuarios.
    expect(Array.isArray(body.data)).toBe(true);

    // Verificar que la lista contenga usuarios.
    expect(body.data.length).toBeGreaterThan(0);

});


// Prueba para consultar un usuario específico por su ID.
test('TY-API-03 - Get User by ID', async ({ request }) => {

    // Consultar el usuario con ID 1.
    const response = await request.get('https://testyard.onrender.com/api/users/1', {
        headers: {
            'X-Sandbox': sandboxId
        }
    });

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que la respuesta sea exitosa.
    expect(body.success).toBe(true);

    // Verificar que el ID del usuario sea 1.
    expect(body.data.id).toBe(1);

    // Verificar que el usuario tenga un nombre.
    expect(body.data.name).toBeTruthy();

    // Verificar que el usuario tenga un puesto de trabajo.
    expect(body.data.job).toBeTruthy();

});


// Prueba para crear un usuario nuevo.
test('TY-API-04 - Create User', async ({ request }) => {

    // Enviar una solicitud POST para crear el usuario.
    const response = await request.post('https://testyard.onrender.com/api/users', {
        headers: {
            'X-Sandbox': sandboxId,
            'Content-Type': 'application/json'
        },
        data: {
            name: 'Laura QA',
            job: 'Software Tester'
        }
    });

    // Verificar que la respuesta tenga estado 201.
    expect(response.status()).toBe(201);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que la respuesta sea exitosa.
    expect(body.success).toBe(true);

    // Verificar que el usuario tenga un ID.
    expect(body.data.id).toBeTruthy();

    // Verificar el nombre del usuario.
    expect(body.data.name).toBe('Laura QA');

    // Verificar el puesto de trabajo.
    expect(body.data.job).toBe('Software Tester');

});

// Prueba para verificar el inicio de sesión.
test('TY-API-05 - Login', async ({ request }) => {

    // Enviar las credenciales de la cuenta de demostración.
    const response = await request.post('https://testyard.onrender.com/api/auth/login', {
        headers: {
            'X-Sandbox': sandboxId,
            'Content-Type': 'application/json'
        },
        data: {
            email: 'practice@testyard.dev',
            password: 'SecretPass1!'
        }
    });

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que la respuesta sea exitosa.
    expect(body.success).toBe(true);

    // Verificar que se devuelva un token.
    expect(body.data.token).toBeTruthy();

    // Verificar que el tiempo de expiración sea mayor a cero.
    expect(body.data.expiresInSeconds).toBeGreaterThan(0);

});
