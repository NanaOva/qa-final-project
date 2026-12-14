
// Importar las herramientas necesarias de Playwright.
const { test, expect } = require('@playwright/test');

// Prueba para consultar la lista de productos de Toolshop.
test('TS-API-01 - List Products', async ({ request }) => {

    // Realizar una solicitud GET para obtener los productos.
    const response = await request.get('https://api.practicesoftwaretesting.com/products');

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que la respuesta contenga una lista de productos.
    expect(Array.isArray(body.data)).toBe(true);

    // Verificar que la lista no esté vacía.
    expect(body.data.length).toBeGreaterThan(0);

    // Verificar que el primer producto tenga nombre.
    expect(body.data[0].name).toBeTruthy();

    // Verificar que el precio sea un número.
    expect(typeof body.data[0].price).toBe('number');

});

// 
// Prueba para consultar un producto específico por su ID.
test('TS-API-02 - Get Product by ID', async ({ request }) => {

    // Consultar primero la lista de productos.
    const listResponse = await request.get(
        'https://api.practicesoftwaretesting.com/products'
    );

    // Verificar que la lista responda correctamente.
    expect(listResponse.status()).toBe(200);

    // Obtener los productos.
    const listBody = await listResponse.json();

    // Seleccionar el primer producto de la lista.
    const product = listBody.data[0];

    // Consultar el producto utilizando su ID.
    const response = await request.get(
        `https://api.practicesoftwaretesting.com/products/${product.id}`
    );

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos del producto.
    const body = await response.json();

    // Verificar que el ID corresponda al producto consultado.
    expect(body.id).toBe(product.id);

    // Verificar que el nombre coincida con el de la lista.
    expect(body.name).toBe(product.name);

    // Verificar que el precio sea numérico.
    expect(typeof body.price).toBe('number');

    // Verificar que el producto tenga una categoría.
    expect(body.category.name).toBeTruthy();

    // Verificar que tenga especificaciones.
    expect(Array.isArray(body.specs)).toBe(true);
    expect(body.specs.length).toBeGreaterThan(0);

});


// Prueba para consultar la lista de categorías.
test('TS-API-03 - List Categories', async ({ request }) => {

    // Realizar una solicitud GET para obtener las categorías.
    const response = await request.get('https://api.practicesoftwaretesting.com/categories');

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que la respuesta sea una lista.
    expect(Array.isArray(body)).toBe(true);

    // Verificar que existan categorías.
    expect(body.length).toBeGreaterThan(0);

    // Verificar que la primera categoría tenga nombre.
    expect(body[0].name).toBeTruthy();

    // Verificar que la primera categoría tenga un ID.
    expect(body[0].id).toBeTruthy();

});


// Prueba para consultar la lista de marcas.
test('TS-API-04 - List Brands', async ({ request }) => {

    // Realizar una solicitud GET para obtener las marcas.
    const response = await request.get('https://api.practicesoftwaretesting.com/brands');

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que la respuesta sea una lista.
    expect(Array.isArray(body)).toBe(true);

    // Verificar que existan marcas.
    expect(body.length).toBeGreaterThan(0);

    // Verificar que la primera marca tenga nombre.
    expect(body[0].name).toBeTruthy();

    // Verificar que la primera marca tenga un ID.
    expect(body[0].id).toBeTruthy();

});


// Prueba para buscar productos por nombre.
test('TS-API-05 - Search Products', async ({ request }) => {

    // Buscar productos utilizando la palabra pliers.
    const response = await request.get(
        'https://api.practicesoftwaretesting.com/products/search?q=pliers'
    );

    // Verificar que la respuesta tenga estado 200.
    expect(response.status()).toBe(200);

    // Obtener los datos de la respuesta.
    const body = await response.json();

    // Verificar que exista una lista de productos.
    expect(Array.isArray(body.data)).toBe(true);

    // Verificar que la búsqueda devuelva resultados.
    expect(body.data.length).toBeGreaterThan(0);

    // Verificar que el total de resultados sea mayor a cero.
    expect(body.total).toBeGreaterThan(0);

    // Verificar que el primer producto tenga nombre.
    expect(body.data[0].name).toBeTruthy();

    // Verificar que el precio sea numérico.
    expect(typeof body.data[0].price).toBe('number');

});
