# TEST PLAN – QA Automation Final Project

## 1. Nombre del proyecto

QA Automation Final Project.

## 2. Aplicaciones bajo prueba

- **TestYard:** aplicación utilizada para realizar pruebas de API y de interfaz de usuario.
- **Practice Software Testing (Toolshop):** aplicación utilizada para validar funcionalidades de API y de interfaz de usuario relacionadas con productos.

## 3. Objetivo de las pruebas

El objetivo es verificar el funcionamiento de las dos aplicaciones mediante pruebas automatizadas de API y UI, validar sus funcionalidades principales e identificar posibles errores.

## 4. Alcance

El proyecto contempla tres módulos de automatización:

- **Postman y Newman:** ejecución de 15 pruebas de endpoints API.
- **Playwright API:** ejecución de 10 pruebas de servicios API.
- **Playwright UI:** ejecución de 10 pruebas de interfaz de usuario.

También incluye la integración de las pruebas mediante GitHub Actions y la generación de reportes de ejecución.

## 5. Funcionalidades que serán probadas

**TestYard**

API:

- Health Check.
- Listado de usuarios.
- Consulta de usuarios por ID.
- Creación de usuarios.
- Inicio de sesión.

Interfaz de usuario:

- Página principal.
- Elemento de búsqueda.
- Búsqueda de Playwright Lab.
- Menú de frameworks.
- Tarjeta del laboratorio de locators.

**Toolshop**

API:

- Listado de productos.
- Consulta de productos por ID.
- Listado de categorías.
- Listado de marcas.
- Búsqueda de productos.

Interfaz de usuario:

- Página principal.
- Búsqueda de productos.
- Visualización de resultados.
- Detalle de productos.
- Precio de los productos.

## 6. Herramientas utilizadas

- **Postman:** creación y organización de solicitudes API.
- **Newman:** ejecución automatizada de colecciones de Postman.
- **Newman HTML Extra Reporter:** generación de reportes HTML.
- **Playwright:** automatización de pruebas API y UI.
- **Node.js y npm:** entorno de ejecución y administración de dependencias.
- **Git y GitHub:** control de versiones y almacenamiento del proyecto.
- **GitHub Actions:** ejecución automática de las pruebas.
- **Chromium:** navegador utilizado para las pruebas de interfaz.

## 7. Tipos de pruebas

- **Pruebas de API:** permiten validar los endpoints de las aplicaciones, los códigos de estado HTTP y los datos recibidos. Se realizan utilizando Postman, Newman y Playwright.
- **Pruebas de interfaz de usuario (UI):** permiten comprobar el funcionamiento de los elementos y las funcionalidades principales de las aplicaciones web. Se realizan utilizando Playwright.

## 8. Criterios de aceptación

- Las solicitudes API deben responder con los códigos de estado esperados.
- Las respuestas deben contener los datos y estructuras definidos en las validaciones.
- Los elementos principales de las interfaces deben estar disponibles y funcionar correctamente.
- Las búsquedas deben mostrar resultados relacionados con el criterio ingresado.
- Las pruebas deben registrar su resultado como aprobadas o fallidas.
- Los reportes de Newman y Playwright deben generarse correctamente.
- El pipeline debe ejecutar los módulos de pruebas configurados y mostrar sus resultados.

## 9. Riesgos y limitaciones

- Las aplicaciones externas pueden presentar interrupciones o cambios en sus interfaces.
- La disponibilidad de los servicios API puede afectar la ejecución de las pruebas.
- Algunos elementos de la interfaz pueden cambiar y requerir actualizaciones en los selectores.
- Se necesita conexión a internet para acceder a las aplicaciones.
- Los resultados de GitHub Actions pueden variar debido a las condiciones del entorno de ejecución remoto.
