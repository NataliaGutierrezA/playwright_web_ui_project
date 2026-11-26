# playwright_web_ui_project

Pruebas web de interfaz para [DemoQA](https://demoqa.com) con Playwright y TypeScript: registro, login y colección de libros.

## Contenido

- [Stack](#stack)
- [Instalación](#instalación)
- [Estructura de carpetas](#estructura-de-carpetas)
- [Segregación de responsabilidades](#segregación-de-responsabilidades)
- [Comunicación entre capas](#comunicación-entre-capas)
- [Escenarios](#escenarios)
- [Comandos más usados](#comandos-más-usados)
- [Configuración](#configuración)
- [Consideraciones](#consideraciones)

## Stack

| Herramienta                 | Versión       | Uso                                   |
| --------------------------- | ------------- | ------------------------------------- |
| Node.js                     | 22 o superior | Entorno de ejecución                  |
| pnpm                        | 12.16.1       | Gestor de paquetes                    |
| TypeScript                  | 6             | Lenguaje, con modo estricto           |
| Playwright Test             | 1.65          | Automatización y ejecución de pruebas |
| Reporter HTML de Playwright | Incluido      | Reporte con pasos, capturas y trazas  |
| ESLint                      | 10            | Análisis estático                     |
| Prettier                    | 3             | Formato del código                    |

Navegadores configurados: **Chromium**, **Firefox** y **WebKit**.

## Instalación

Desde la raíz del proyecto:

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install --with-deps
```

`--with-deps` instala librerías del sistema y en Linux puede pedir la contraseña de `sudo`.

Opcionalmente, para cambiar la configuración local:

```bash
cp .env.example .env
```

## Estructura de carpetas

Cada capa tiene una subcarpeta por aplicación (hoy solo `demoqa/`).

```text
playwright_web_ui_project/
├── tests/demoqa/            # Escenarios de prueba (*.spec.ts)
├── fixtures/
│   ├── common.ts            # Fixtures comunes a cualquier aplicación
│   └── demoqa/              # Crea los objetos que usan los tests de DemoQA
├── pages/demoqa/
│   ├── actions/             # Acciones del usuario en cada pantalla
│   └── locators/            # Selectores de cada pantalla
├── network/demoqa/          # Espera de respuestas del tráfico de la página
├── assertions/demoqa/       # Validaciones reutilizables
├── data/demoqa/             # Datos de prueba y mensajes esperados
├── config/
│   ├── env.ts               # Variables de entorno comunes
│   └── demoqa/              # Configuración propia de DemoQA (URL)
├── utils/                   # Funciones genéricas de apoyo
├── playwright.config.ts     # Configuración de Playwright
├── tsconfig.json            # Configuración de TypeScript
├── eslint.config.mjs        # Reglas de ESLint
├── .env.example             # Plantilla de variables de entorno
└── package.json             # Dependencias y scripts
```

Se generan al ejecutar y no se versionan: `node_modules/`, `playwright-report/` y `test-results/`.

## Segregación de responsabilidades

| Capa           | Hace                                                           | No hace                                                                     |
| -------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **Tests**      | Describe el escenario por pasos y decide el resultado esperado | No define selectores                                                        |
| **Fixtures**   | Instancia acciones y red, y las entrega a cada test            | No contiene lógica de prueba                                                |
| **Actions**    | Navega, llena, hace clic y expone elementos                    | No usa `expect`                                                             |
| **Locators**   | Define cómo encontrar cada elemento                            | No interactúa con la página                                                 |
| **Network**    | Espera las respuestas a las peticiones que envía la página     | No llama a la API ni valida                                                 |
| **Assertions** | Agrupa validaciones que se repiten                             | No ejecuta acciones del usuario (solo centra un elemento para la evidencia) |
| **Data**       | Credenciales, usuarios, libros y mensajes                      | No contiene lógica de pantalla                                              |
| **Config**     | Lee las variables de entorno y define URLs                     | No contiene datos de prueba                                                 |
| **Utils**      | Alertas, desplazamiento y pasos con captura                    | No depende de una aplicación concreta                                       |

### Dónde poner un cambio

| Si cambia...                             | Se modifica en...        |
| ---------------------------------------- | ------------------------ |
| Un selector de la página                 | `pages/demoqa/locators/` |
| La forma de interactuar con una pantalla | `pages/demoqa/actions/`  |
| Un endpoint observado                    | `network/demoqa/`        |
| Un mensaje esperado o un dato            | `data/demoqa/`           |
| Una validación compartida                | `assertions/demoqa/`     |
| El flujo o el resultado de un escenario  | `tests/demoqa/`          |

## Comunicación entre capas

```text
                          ┌──────────────┐
            data ───────▶ │    tests     │ ◀─────── fixtures (entregan los objetos)
                          └──────┬───────┘
              ┌──────────────────┼──────────────────┐
              ▼                  ▼                  ▼
         ┌─────────┐        ┌─────────┐       ┌────────────┐
         │ actions │        │ network │       │ assertions │
         └────┬────┘        └────┬────┘       └─────┬──────┘
              ▼                  │                  │
         ┌──────────┐            │                  │
         │ locators │            │                  │
         └────┬─────┘            │                  │
              ▼                  ▼                  ▼
         ┌──────────────────────────────────────────────┐
         │        Navegador (página de DemoQA)          │
         └──────────────────────────────────────────────┘

   config ──▶ actions y playwright.config.ts
   utils  ──▶ actions y fixtures
```

1. El **test** importa `test` y `expect` desde `fixtures/demoqa` y pide los objetos que necesita.
2. Los **fixtures** crean esos objetos con la página (`page`) del test.
3. El test llama a las **actions** con valores de **data**.
4. Las actions usan los **locators** para actuar sobre la página.
5. Para validar el servidor, el test pide a **network** que espere la respuesta **antes** de hacer clic.
6. El test valida con `expect` o con las funciones de **assertions**.

### Ejemplo: registro de un usuario

```ts
import { expectSuccessfulRegistration } from '../../assertions/demoqa/registrationAssertions';
import { newRegistrationUser } from '../../data/demoqa/registrationUser';
import { expect, test } from '../../fixtures/demoqa';

test('a new user can register', async ({ registerActions, registerNetwork }) => {
  const user = newRegistrationUser(); // data

  await registerActions.open(); // actions
  await expect(registerActions.captchaResponse).not.toHaveValue('');
  await registerActions.fillForm(user);

  // Sin await: las esperas deben quedar activas antes del clic
  const responsePromise = registerNetwork.waitForRegistration(); // network
  const alert = registerActions.waitForAlert();

  await registerActions.submit();

  await expectSuccessfulRegistration({ response: await responsePromise, alert }, user.userName); // assertions
});
```

### Evidencias

El fixture `stepWithScreenshot` agrupa acciones en un paso del reporte y adjunta una captura al terminarlo, también si el paso falla.

## Escenarios

| Archivo                   | Escenario                                              |
| ------------------------- | ------------------------------------------------------ |
| `login.spec.ts`           | `a registered user can log in`                         |
| `login.spec.ts`           | `a user cannot log in with invalid credentials`        |
| `register.spec.ts`        | `a new user can register`                              |
| `register.spec.ts`        | `a user cannot register with a weak password`          |
| `book-collection.spec.ts` | `a user sees that a book is already in the collection` |
| `book-collection.spec.ts` | `a new user can add a book to the collection`          |

Los escenarios de `book-collection.spec.ts` tienen la etiqueta `@e2e`.

## Comandos más usados

Todos se ejecutan desde la raíz del proyecto. Las opciones se pueden combinar.

### Ejecución general

| Objetivo                                 | Comando                   |
| ---------------------------------------- | ------------------------- |
| Todos los tests en todos los navegadores | `pnpm test`               |
| Listar los tests sin ejecutarlos         | `pnpm test --list`        |
| Solo los tests `@e2e`                    | `pnpm test:e2e`           |
| Repetir los que fallaron                 | `pnpm test --last-failed` |

### Por interfaz (visual)

| Objetivo                                 | Comando                                |
| ---------------------------------------- | -------------------------------------- |
| Interfaz de Playwright                   | `pnpm test:ui`                         |
| Navegador visible                        | `pnpm test:headed`                     |
| Navegador visible, 2 segundos por acción | `SLOW_MO_MS=2000 pnpm test:headed`     |
| Depurar paso a paso                      | `pnpm test --debug --project=chromium` |

En la interfaz de Playwright, pulsa ▶ para ejecutar.

### Por workers

| Objetivo                            | Comando                                             |
| ----------------------------------- | --------------------------------------------------- |
| Un worker (secuencial, uno por uno) | `pnpm test --workers=1`                             |
| Cuatro workers en paralelo          | `pnpm test --workers=4`                             |
| Secuencial y visible en Chromium    | `pnpm test --project=chromium --workers=1 --headed` |

Sin `--workers` se usa la variable `WORKERS` (2 por defecto).

### Por navegador

| Objetivo              | Comando                                            |
| --------------------- | -------------------------------------------------- |
| Chromium              | `pnpm test --project=chromium`                     |
| Firefox               | `pnpm test --project=firefox`                      |
| WebKit                | `pnpm test --project=webkit`                       |
| Firefox y WebKit      | `pnpm test --project=firefox --project=webkit`     |
| Instalar un navegador | `pnpm exec playwright install --with-deps firefox` |

### Por feature

| Feature                   | Comando                                          |
| ------------------------- | ------------------------------------------------ |
| Login                     | `pnpm test tests/demoqa/login.spec.ts`           |
| Registro                  | `pnpm test tests/demoqa/register.spec.ts`        |
| Colección de libros       | `pnpm test tests/demoqa/book-collection.spec.ts` |
| Toda la aplicación DemoQA | `pnpm test:demoqa`                               |

Ejemplo visual en un navegador:

```bash
pnpm test tests/demoqa/login.spec.ts --project=chromium --ui
```

### Por escenario puntual

`-g` filtra por el nombre del escenario.

**Login exitoso**

```bash
pnpm test tests/demoqa/login.spec.ts -g "a registered user can log in" --project=chromium --headed
```

**Login fallido**

```bash
pnpm test tests/demoqa/login.spec.ts -g "a user cannot log in with invalid credentials" --project=chromium --headed
```

**Registro exitoso**

```bash
pnpm test tests/demoqa/register.spec.ts -g "a new user can register" --project=chromium --headed
```

**Registro con contraseña débil**

```bash
pnpm test tests/demoqa/register.spec.ts -g "a user cannot register with a weak password" --project=chromium --headed
```

**Libro que ya está en la colección**

```bash
pnpm test tests/demoqa/book-collection.spec.ts -g "a user sees that a book is already in the collection" --project=chromium --headed
```

**Agregar un libro a la colección**

```bash
pnpm test tests/demoqa/book-collection.spec.ts -g "a new user can add a book to the collection" --project=chromium --headed
```

Cambia `--headed` por `--ui` para usar la interfaz, o quítalo para ejecutar sin ventana.

### Reportes

```bash
pnpm report:html
```

Abre el reporte HTML de la última ejecución.

### Calidad del código

| Objetivo          | Comando             |
| ----------------- | ------------------- |
| Revisar tipos     | `pnpm typecheck`    |
| Análisis estático | `pnpm lint`         |
| Revisar formato   | `pnpm format:check` |
| Aplicar formato   | `pnpm format`       |

## Configuración

Variables que se pueden definir en `.env` o delante del comando:

| Variable     | Valor por defecto    | Descripción                               |
| ------------ | -------------------- | ----------------------------------------- |
| `DEMOQA_URL` | `https://demoqa.com` | URL de la aplicación                      |
| `HEADLESS`   | `true`               | `false` muestra el navegador              |
| `TIMEOUT_MS` | `10000`              | Tiempo máximo de cada acción y validación |
| `WORKERS`    | `2`                  | Tests en paralelo                         |
| `SLOW_MO_MS` | `0`                  | Pausa por operación del navegador         |

El tiempo máximo por test es de 30 segundos, o 120 segundos cuando `SLOW_MO_MS` es mayor que 0. En caso de fallo se guardan captura y traza.

## Consideraciones

- **Sitio externo:** los tests dependen de que DemoQA esté disponible.
- **Cuentas fijas:** `data/demoqa/credentials.ts` usa dos cuentas de prueba. Si se borran en DemoQA, hay que volver a crearlas; la de la colección debe tener el libro "Eloquent JavaScript".
- **Cuentas nuevas:** el registro exitoso y la prueba de agregar un libro crean una cuenta en cada ejecución.
- **reCAPTCHA:** el formulario de registro tiene un reCAPTCHA invisible que borra los campos al resolverse. Por eso se espera su respuesta antes de llenarlo.
- **Paralelismo:** se han observado fallos intermitentes al ejecutar todo en paralelo en varios navegadores. La causa no está confirmada; si ocurre, usa `--workers=1`.
