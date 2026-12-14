# TEST CASES – QA Automation Final Project

**Autor:** Nathalia Ovares Vindas  
**Proyecto:** QA Automation Final Project

> Los resultados de esta documentación corresponden a las ejecuciones locales de las pruebas. El estado de GitHub Actions se registra por separado en la sección de observaciones.

## 1. Newman – API Testing

### TestYard

| Campo           | Valor                                                    |
| --------------- | -------------------------------------------------------- |
| Test ID         | NW-TY-01                                                 |
| Application     | TestYard                                                 |
| Test Name       | Health Check                                             |
| Preconditions   | API disponible.                                          |
| Test Steps      | Enviar una solicitud para consultar el estado de la API. |
| Expected Result | Respuesta exitosa que indique que la API funciona.       |
| Actual Result   | La solicitud respondió correctamente.                    |
| Status          | Pass                                                     |

| Campo           | Valor                                                |
| --------------- | ---------------------------------------------------- |
| Test ID         | NW-TY-02                                             |
| Application     | TestYard                                             |
| Test Name       | List Users                                           |
| Preconditions   | API disponible y sandbox configurado.                |
| Test Steps      | Consultar la lista de usuarios.                      |
| Expected Result | Obtener una lista de usuarios con respuesta exitosa. |
| Actual Result   | Se obtuvo la lista de usuarios correctamente.        |
| Status          | Pass                                                 |

| Campo           | Valor                                               |
| --------------- | --------------------------------------------------- |
| Test ID         | NW-TY-03                                            |
| Application     | TestYard                                            |
| Test Name       | Get User by ID                                      |
| Preconditions   | API disponible y usuario existente.                 |
| Test Steps      | Consultar un usuario mediante su identificador.     |
| Expected Result | Obtener la información del usuario solicitado.      |
| Actual Result   | Se obtuvo la información del usuario correctamente. |
| Status          | Pass                                                |

| Campo           | Valor                                              |
| --------------- | -------------------------------------------------- |
| Test ID         | NW-TY-04                                           |
| Application     | TestYard                                           |
| Test Name       | Create User                                        |
| Preconditions   | API disponible y sandbox configurado.              |
| Test Steps      | Enviar los datos necesarios para crear un usuario. |
| Expected Result | El usuario debe crearse correctamente.             |
| Actual Result   | El usuario se creó correctamente.                  |
| Status          | Pass                                               |

| Campo           | Valor                                                       |
| --------------- | ----------------------------------------------------------- |
| Test ID         | NW-TY-05                                                    |
| Application     | TestYard                                                    |
| Test Name       | Update User                                                 |
| Preconditions   | Usuario creado o existente.                                 |
| Test Steps      | Enviar una solicitud para actualizar los datos del usuario. |
| Expected Result | La API debe confirmar la actualización.                     |
| Actual Result   | La solicitud de actualización se ejecutó correctamente.     |
| Status          | Pass                                                        |

| Campo           | Valor                                                  |
| --------------- | ------------------------------------------------------ |
| Test ID         | NW-TY-06                                               |
| Application     | TestYard                                               |
| Test Name       | Verify Updated User                                    |
| Preconditions   | Usuario actualizado previamente.                       |
| Test Steps      | Consultar nuevamente el usuario actualizado.           |
| Expected Result | Los datos consultados deben reflejar la actualización. |
| Actual Result   | La verificación se ejecutó correctamente.              |
| Status          | Pass                                                   |

| Campo           | Valor                                                 |
| --------------- | ----------------------------------------------------- |
| Test ID         | NW-TY-07                                              |
| Application     | TestYard                                              |
| Test Name       | Delete User                                           |
| Preconditions   | Usuario de prueba existente.                          |
| Test Steps      | Enviar una solicitud para eliminar el usuario.        |
| Expected Result | El usuario debe eliminarse correctamente.             |
| Actual Result   | La solicitud de eliminación se ejecutó correctamente. |
| Status          | Pass                                                  |

| Campo           | Valor                                                      |
| --------------- | ---------------------------------------------------------- |
| Test ID         | NW-TY-08                                                   |
| Application     | TestYard                                                   |
| Test Name       | Login                                                      |
| Preconditions   | Credenciales de demostración disponibles.                  |
| Test Steps      | Enviar las credenciales al endpoint de inicio de sesión.   |
| Expected Result | La autenticación debe completarse correctamente.           |
| Actual Result   | La solicitud de inicio de sesión se ejecutó correctamente. |
| Status          | Pass                                                       |

### Toolshop

| Campo           | Valor                                  |
| --------------- | -------------------------------------- |
| Test ID         | NW-TS-01                               |
| Application     | Toolshop                               |
| Test Name       | List Products                          |
| Preconditions   | API disponible.                        |
| Test Steps      | Consultar el listado de productos.     |
| Expected Result | Obtener una lista de productos.        |
| Actual Result   | La solicitud se ejecutó correctamente. |
| Status          | Pass                                   |

| Campo           | Valor                                            |
| --------------- | ------------------------------------------------ |
| Test ID         | NW-TS-02                                         |
| Application     | Toolshop                                         |
| Test Name       | Get Product by ID                                |
| Preconditions   | API disponible y producto existente.             |
| Test Steps      | Consultar un producto mediante su identificador. |
| Expected Result | Obtener los detalles del producto.               |
| Actual Result   | La solicitud se ejecutó correctamente.           |
| Status          | Pass                                             |

| Campo           | Valor                                  |
| --------------- | -------------------------------------- |
| Test ID         | NW-TS-03                               |
| Application     | Toolshop                               |
| Test Name       | Categories                             |
| Preconditions   | API disponible.                        |
| Test Steps      | Consultar las categorías disponibles.  |
| Expected Result | Obtener una lista de categorías.       |
| Actual Result   | La solicitud se ejecutó correctamente. |
| Status          | Pass                                   |

| Campo           | Valor                                  |
| --------------- | -------------------------------------- |
| Test ID         | NW-TS-04                               |
| Application     | Toolshop                               |
| Test Name       | Brands                                 |
| Preconditions   | API disponible.                        |
| Test Steps      | Consultar las marcas disponibles.      |
| Expected Result | Obtener una lista de marcas.           |
| Actual Result   | La solicitud se ejecutó correctamente. |
| Status          | Pass                                   |

| Campo           | Valor                                                    |
| --------------- | -------------------------------------------------------- |
| Test ID         | NW-TS-05                                                 |
| Application     | Toolshop                                                 |
| Test Name       | Search Products                                          |
| Preconditions   | API disponible.                                          |
| Test Steps      | Buscar productos utilizando un término de búsqueda.      |
| Expected Result | Obtener productos relacionados con el término ingresado. |
| Actual Result   | La búsqueda se ejecutó correctamente.                    |
| Status          | Pass                                                     |

| Campo           | Valor                                                      |
| --------------- | ---------------------------------------------------------- |
| Test ID         | NW-TS-06                                                   |
| Application     | Toolshop                                                   |
| Test Name       | Login                                                      |
| Preconditions   | API disponible y credenciales configuradas.                |
| Test Steps      | Enviar una solicitud de inicio de sesión.                  |
| Expected Result | La API debe responder según el resultado de autenticación. |
| Actual Result   | La solicitud se ejecutó correctamente.                     |
| Status          | Pass                                                       |

| Campo           | Valor                                                   |
| --------------- | ------------------------------------------------------- |
| Test ID         | NW-TS-07                                                |
| Application     | Toolshop                                                |
| Test Name       | Get Product by Category                                 |
| Preconditions   | API disponible y categoría existente.                   |
| Test Steps      | Consultar los productos pertenecientes a una categoría. |
| Expected Result | Obtener los productos correspondientes a la categoría.  |
| Actual Result   | La solicitud se ejecutó correctamente.                  |
| Status          | Pass                                                    |

## 2. Playwright – API Testing

### TestYard

| Campo           | Valor                                           |
| --------------- | ----------------------------------------------- |
| Test ID         | PW-TY-API-01                                    |
| Application     | TestYard                                        |
| Test Name       | Health Check                                    |
| Preconditions   | API disponible.                                 |
| Test Steps      | Consultar `/api/health` y validar la respuesta. |
| Expected Result | Estado HTTP 200 y estado de API igual a `ok`.   |
| Actual Result   | La respuesta cumplió las validaciones.          |
| Status          | Pass                                            |

| Campo           | Valor                                                 |
| --------------- | ----------------------------------------------------- |
| Test ID         | PW-TY-API-02                                          |
| Application     | TestYard                                              |
| Test Name       | List Users                                            |
| Preconditions   | API disponible y sandbox configurado.                 |
| Test Steps      | Consultar `/api/users` y revisar los datos recibidos. |
| Expected Result | Estado HTTP 200 y lista de usuarios no vacía.         |
| Actual Result   | Se obtuvo una lista de usuarios correctamente.        |
| Status          | Pass                                                  |

| Campo           | Valor                                                     |
| --------------- | --------------------------------------------------------- |
| Test ID         | PW-TY-API-03                                              |
| Application     | TestYard                                                  |
| Test Name       | Get User by ID                                            |
| Preconditions   | API disponible y usuario con ID 1 existente.              |
| Test Steps      | Consultar `/api/users/1` y validar sus datos.             |
| Expected Result | Estado HTTP 200, ID correcto, nombre y puesto de trabajo. |
| Actual Result   | La información del usuario cumplió las validaciones.      |
| Status          | Pass                                                      |

| Campo           | Valor                                                     |
| --------------- | --------------------------------------------------------- |
| Test ID         | PW-TY-API-04                                              |
| Application     | TestYard                                                  |
| Test Name       | Create User                                               |
| Preconditions   | API disponible y sandbox configurado.                     |
| Test Steps      | Enviar una solicitud POST con nombre y puesto de trabajo. |
| Expected Result | Estado HTTP 201 y datos del usuario creado.               |
| Actual Result   | El usuario se creó y los datos fueron validados.          |
| Status          | Pass                                                      |

| Campo           | Valor                                                    |
| --------------- | -------------------------------------------------------- |
| Test ID         | PW-TY-API-05                                             |
| Application     | TestYard                                                 |
| Test Name       | Login                                                    |
| Preconditions   | Credenciales de demostración disponibles.                |
| Test Steps      | Enviar las credenciales al endpoint de autenticación.    |
| Expected Result | Estado HTTP 200 y token con tiempo de expiración válido. |
| Actual Result   | La respuesta cumplió las validaciones de autenticación.  |
| Status          | Pass                                                     |

### Toolshop

| Campo           | Valor                                                     |
| --------------- | --------------------------------------------------------- |
| Test ID         | PW-TS-API-01                                              |
| Application     | Toolshop                                                  |
| Test Name       | List Products                                             |
| Preconditions   | API disponible.                                           |
| Test Steps      | Consultar `/products` y revisar la lista recibida.        |
| Expected Result | Estado HTTP 200 y lista de productos con nombre y precio. |
| Actual Result   | Se obtuvo una lista de productos correctamente.           |
| Status          | Pass                                                      |

| Campo           | Valor                                                            |
| --------------- | ---------------------------------------------------------------- |
| Test ID         | PW-TS-API-02                                                     |
| Application     | Toolshop                                                         |
| Test Name       | Get Product by ID                                                |
| Preconditions   | API disponible y productos registrados.                          |
| Test Steps      | Consultar la lista, seleccionar un producto y consultar su ID.   |
| Expected Result | Obtener los datos del producto, su categoría y especificaciones. |
| Actual Result   | Los datos del producto cumplieron las validaciones.              |
| Status          | Pass                                                             |

| Campo           | Valor                                                  |
| --------------- | ------------------------------------------------------ |
| Test ID         | PW-TS-API-03                                           |
| Application     | Toolshop                                               |
| Test Name       | List Categories                                        |
| Preconditions   | API disponible.                                        |
| Test Steps      | Consultar `/categories`.                               |
| Expected Result | Estado HTTP 200 y lista de categorías con nombre e ID. |
| Actual Result   | Se obtuvo la lista de categorías correctamente.        |
| Status          | Pass                                                   |

| Campo           | Valor                                              |
| --------------- | -------------------------------------------------- |
| Test ID         | PW-TS-API-04                                       |
| Application     | Toolshop                                           |
| Test Name       | List Brands                                        |
| Preconditions   | API disponible.                                    |
| Test Steps      | Consultar `/brands`.                               |
| Expected Result | Estado HTTP 200 y lista de marcas con nombre e ID. |
| Actual Result   | Se obtuvo la lista de marcas correctamente.        |
| Status          | Pass                                               |

| Campo           | Valor                                                       |
| --------------- | ----------------------------------------------------------- |
| Test ID         | PW-TS-API-05                                                |
| Application     | Toolshop                                                    |
| Test Name       | Search Products                                             |
| Preconditions   | API disponible.                                             |
| Test Steps      | Buscar productos utilizando el término `pliers`.            |
| Expected Result | Estado HTTP 200 y resultados con nombre y precio.           |
| Actual Result   | La búsqueda devolvió resultados y cumplió las validaciones. |
| Status          | Pass                                                        |

## 3. Playwright – UI Testing

### TestYard

| Campo           | Valor                                                                |
| --------------- | -------------------------------------------------------------------- |
| Test ID         | TY-UI-01                                                             |
| Application     | TestYard                                                             |
| Test Name       | Open Home Page                                                       |
| Preconditions   | Aplicación disponible y navegador instalado.                         |
| Test Steps      | Abrir la página principal de TestYard.                               |
| Expected Result | La URL debe corresponder a TestYard y el contenido debe ser visible. |
| Actual Result   | La página principal abrió correctamente.                             |
| Status          | Pass                                                                 |

| Campo           | Valor                                          |
| --------------- | ---------------------------------------------- |
| Test ID         | TY-UI-02                                       |
| Application     | TestYard                                       |
| Test Name       | Verify Page Search                             |
| Preconditions   | Página principal disponible.                   |
| Test Steps      | Localizar el buscador e ingresar `Playwright`. |
| Expected Result | El buscador debe mostrar el texto ingresado.   |
| Actual Result   | El texto se ingresó correctamente.             |
| Status          | Pass                                           |

| Campo           | Valor                                                          |
| --------------- | -------------------------------------------------------------- |
| Test ID         | TY-UI-03                                                       |
| Application     | TestYard                                                       |
| Test Name       | Search for Playwright Lab                                      |
| Preconditions   | Página principal disponible.                                   |
| Test Steps      | Buscar `Playwright` y verificar el encabezado del laboratorio. |
| Expected Result | El encabezado Playwright lab debe estar visible.               |
| Actual Result   | El encabezado se mostró correctamente.                         |
| Status          | Pass                                                           |

| Campo           | Valor                                       |
| --------------- | ------------------------------------------- |
| Test ID         | TY-UI-04                                    |
| Application     | TestYard                                    |
| Test Name       | Verify Frameworks Menu                      |
| Preconditions   | Página principal disponible.                |
| Test Steps      | Localizar y seleccionar el menú Frameworks. |
| Expected Result | Debe abrirse la página de Frameworks.       |
| Actual Result   | La navegación se realizó correctamente.     |
| Status          | Pass                                        |

| Campo           | Valor                                                     |
| --------------- | --------------------------------------------------------- |
| Test ID         | TY-UI-05                                                  |
| Application     | TestYard                                                  |
| Test Name       | Verify Locator Lab Card                                   |
| Preconditions   | Página principal disponible.                              |
| Test Steps      | Buscar la tarjeta Locator Lab y verificar su descripción. |
| Expected Result | El título y la descripción deben estar visibles.          |
| Actual Result   | Los elementos fueron encontrados correctamente.           |
| Status          | Pass                                                      |

### Toolshop

| Campo           | Valor                                                                  |
| --------------- | ---------------------------------------------------------------------- |
| Test ID         | TS-UI-01                                                               |
| Application     | Toolshop                                                               |
| Test Name       | Open Home Page                                                         |
| Preconditions   | Aplicación disponible y navegador instalado.                           |
| Test Steps      | Abrir la página principal de Toolshop.                                 |
| Expected Result | La URL debe corresponder a Toolshop y el contenido debe estar visible. |
| Actual Result   | La página principal abrió correctamente.                               |
| Status          | Pass                                                                   |

| Campo           | Valor                                        |
| --------------- | -------------------------------------------- |
| Test ID         | TS-UI-02                                     |
| Application     | Toolshop                                     |
| Test Name       | Verify Product Search                        |
| Preconditions   | Página principal disponible.                 |
| Test Steps      | Localizar el buscador e ingresar `pliers`.   |
| Expected Result | El buscador debe mostrar el texto ingresado. |
| Actual Result   | El texto se ingresó correctamente.           |
| Status          | Pass                                         |

| Campo           | Valor                                                |
| --------------- | ---------------------------------------------------- |
| Test ID         | TS-UI-03                                             |
| Application     | Toolshop                                             |
| Test Name       | Verify Product Search Results                        |
| Preconditions   | Página principal disponible y productos disponibles. |
| Test Steps      | Buscar `pliers` y ejecutar la búsqueda.              |
| Expected Result | Debe mostrarse el producto Combination Pliers.       |
| Actual Result   | El producto se mostró correctamente.                 |
| Status          | Pass                                                 |

| Campo           | Valor                                                         |
| --------------- | ------------------------------------------------------------- |
| Test ID         | TS-UI-04                                                      |
| Application     | Toolshop                                                      |
| Test Name       | Verify Product Details                                        |
| Preconditions   | Página principal disponible y producto existente.             |
| Test Steps      | Buscar Combination Pliers, abrirlo y verificar su encabezado. |
| Expected Result | Debe mostrarse el detalle del producto seleccionado.          |
| Actual Result   | El encabezado del producto se mostró correctamente.           |
| Status          | Pass                                                          |

| Campo           | Valor                                                     |
| --------------- | --------------------------------------------------------- |
| Test ID         | TS-UI-05                                                  |
| Application     | Toolshop                                                  |
| Test Name       | Verify Product Price                                      |
| Preconditions   | Página principal disponible y producto existente.         |
| Test Steps      | Buscar Combination Pliers, abrirlo y localizar el precio. |
| Expected Result | El precio del producto debe estar visible.                |
| Actual Result   | El precio se mostró correctamente.                        |
| Status          | Pass                                                      |

## 4. Resumen de resultados

| Módulo                    | Pruebas | Resultado local |
| ------------------------- | ------: | --------------- |
| Newman – TestYard         |       8 | 8 Pass          |
| Newman – Toolshop         |       7 | 7 Pass          |
| Playwright API – TestYard |       5 | 5 Pass          |
| Playwright API – Toolshop |       5 | 5 Pass          |
| Playwright UI – TestYard  |       5 | 5 Pass          |
| Playwright UI – Toolshop  |       5 | 5 Pass          |
| **Total**                 |  **35** | **35 Pass**     |

### Observaciones

Los resultados de la tabla corresponden a las ejecuciones locales realizadas durante el desarrollo.

En una ejecución de GitHub Actions se presentaron fallos en cuatro pruebas de UI de Toolshop, aunque esas pruebas habían pasado localmente. Por este motivo, se debe revisar la ejecución del pipeline y sus reportes antes de considerar que todas las pruebas pasan también en el entorno de integración continua.
