# QA Automation Final Project

## 1. Descripción del proyecto

Este proyecto consiste en la automatización de pruebas de calidad de software para dos aplicaciones web: TestYard y Practice Software Testing (Toolshop).

Se utilizan Newman y Playwright para realizar pruebas de API y de interfaz de usuario (UI). También se utiliza GitHub Actions para ejecutar las pruebas automáticamente.

## 2. Objetivos

- Automatizar pruebas de API utilizando Newman y Playwright.
- Automatizar pruebas de interfaz de usuario utilizando Playwright.
- Validar el funcionamiento de las aplicaciones.
- Generar reportes con los resultados de las pruebas.
- Integrar la ejecución de pruebas mediante GitHub Actions.

## 3. Aplicaciones bajo prueba

- **TestYard:** aplicación utilizada para realizar pruebas de API y de interfaz de usuario.
- **Practice Software Testing (Toolshop):** aplicación utilizada para validar funcionalidades relacionadas con productos, categorías, marcas y búsquedas.

## 4. Tecnologías y herramientas

- Node.js
- JavaScript
- Playwright
- Postman
- Newman
- Newman HTML Extra Reporter
- Git y GitHub
- GitHub Actions
- Chromium
- Visual Studio Code

## 5. Requisitos de instalación

Para ejecutar el proyecto se necesita:

- Node.js y npm instalados.
- Git instalado.
- Un navegador Chromium compatible con Playwright.
- Acceso a internet para ejecutar las pruebas contra las aplicaciones.

## 6. Instalación del proyecto

Clonar el repositorio:

```bash
git clone https://github.com/NanaOva/qa-final-project.git
```

Ingresar a la carpeta:

```bash
cd qa-final-project
```

Instalar las dependencias:

```bash
npm install
```

Instalar Chromium para Playwright:

```bash
npx playwright install chromium
```

## 7. Configuración de variables de entorno

El proyecto utiliza el archivo de ambiente de Postman ubicado en:

`postman/environments/testing.postman_environment.json`

Antes de ejecutar las pruebas de Newman, se debe verificar que las variables necesarias estén configuradas correctamente.

No se deben publicar contraseñas, tokens ni otros datos sensibles en el repositorio.

## 8. Ejecución de pruebas con Newman

Para ejecutar la colección de pruebas de API con Newman:

```bash
npm run test:newman
```

Para generar el reporte HTML de Newman:

```bash
npx newman run postman/collections/api-tests.postman_collection.json -e postman/environments/testing.postman_environment.json -r cli,htmlextra --reporter-htmlextra-export reports/newman-report.html
```

El reporte se genera en:

`reports/newman-report.html`

## 9. Ejecución de pruebas API con Playwright

Para ejecutar las pruebas API:

```bash
npm run test:api
```

## 10. Ejecución de pruebas UI con Playwright

Para ejecutar las pruebas de interfaz de usuario:

```bash
npm run test:ui
```

## 11. Ejecución de todas las pruebas Playwright

Para ejecutar todas las pruebas automatizadas con Playwright:

```bash
npm test
```

## 12. Consulta de reportes

Playwright genera un reporte HTML en:

`reports/playwright-report`

Para abrirlo:

```bash
npm run report
```

Los resultados y evidencias de ejecución se guardan en:

`reports/test-results`

Newman genera su reporte HTML en:

`reports/newman-report.html`

## 13. Integración continua

El proyecto utiliza GitHub Actions para ejecutar automáticamente las pruebas cuando se realiza un push o pull request hacia la rama `main`.

El pipeline realiza los siguientes pasos:

1. Descarga el repositorio.
2. Configura Node.js.
3. Instala las dependencias.
4. Instala Chromium.
5. Ejecuta las pruebas de Newman.
6. Ejecuta las pruebas de Playwright.
7. Guarda los reportes como artefactos.

Repositorio: https://github.com/NanaOva/qa-final-project

Pipeline: https://github.com/NanaOva/qa-final-project/actions

## 14. Autora

Nathalia Ovares Vindas
