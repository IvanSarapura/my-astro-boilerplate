# Astro Boilerplate

Base de desarrollo con Astro, TypeScript estricto, controles de calidad y pruebas de navegador. Está orientada a sitios frontend, especialmente contenido, landing pages y sitios estáticos; evalúa otras arquitecturas para aplicaciones con necesidades de interacción o servidor diferentes. La página inicial y su favicon son marcadores que deben adaptarse a cada proyecto.

## Crear un proyecto

Si este repositorio está habilitado como plantilla en GitHub, selecciona **Use this template → Create a new repository**. También puedes clonar el repositorio y configurar un remoto propio. Después sigue los pasos de puesta en marcha y la sección [Adaptar esta plantilla a un proyecto](#adaptar-esta-plantilla-a-un-proyecto). Al copiar la plantilla se conservan sus avisos de licencia; consulta [LICENSE](LICENSE).

## Requisitos y puesta en marcha

- Node.js de la versión indicada en `.nvmrc` (26.14.0); por ejemplo, con nvm: `nvm install` y `nvm use`.
- npm y acceso al registro para instalar las dependencias.
- Se admite la familia Node 26 desde 26.14.0; CI prueba la versión exacta de `.nvmrc`, no todas las versiones permitidas. `.npmrc` activa `engine-strict`, por lo que npm rechaza versiones fuera del rango declarado. Al adoptar otra versión mayor, actualiza el rango, los tipos y CI tras comprobar su compatibilidad.

```sh
nvm install
nvm use
npm ci
npm run dev
```

Los dos primeros comandos requieren [nvm](https://github.com/nvm-sh/nvm); si usas otro gestor, selecciona con él la versión de `.nvmrc`. Comprueba la versión activa con `node --version`.

El servidor se ejecuta en primer plano y muestra los logs en la terminal. Para detenerlo, pulsa `Ctrl+C`. También puedes ejecutarlo en segundo plano y gestionarlo con estos comandos:

```sh
npm run dev:background
npm run dev:status
npm run dev:logs
npm run dev:stop
```

Para trabajar con un build de producción, usar `npm run build` y `npm run preview`.

## Comprobaciones

```sh
npm run format:check  # formato
npm run lint          # ESLint
npm run check         # Astro y TypeScript
npm run test:unit     # Vitest
npm run test:e2e      # build y Playwright
npm run test:e2e:built # Playwright sobre dist/ ya generado
```

`npm run format` aplica el formato. Antes de ejecutar E2E por primera vez, instalar los navegadores con `npx playwright install chromium firefox webkit`; en Linux pueden necesitarse dependencias del sistema (`npx playwright install --with-deps chromium firefox webkit`). Para ejecutar un solo motor, usar `npm run test:e2e:built -- --project=chromium` después de compilar. Las pruebas E2E arrancan su propio servidor Vite de preview en el puerto 41327 y fallan si ya está ocupado. El reporte y las trazas se generan en `playwright-report/` y `test-results/` cuando corresponde.

Vitest está preparado para `tests/unit/**/*.test.ts` y permite una suite vacía mientras no haya lógica que probar: un resultado correcto con cero pruebas no acredita cobertura. Añadir pruebas de comportamiento al incorporar funcionalidades, y extender las pruebas de navegador a los recorridos críticos. Las comprobaciones automáticas de accesibilidad no sustituyen la revisión manual.

Por ejemplo, para probar una función real `sumar` exportada desde `src/lib/sumar.ts`, crea `tests/unit/sumar.test.ts` con el siguiente contenido y ejecuta `npm run test:unit`:

```ts
import { expect, test } from 'vitest';
import { sumar } from '../../src/lib/sumar';

test('suma dos números', () => {
  expect(sumar(2, 3)).toBe(5);
});
```

El ejemplo presupone que has creado esa función; adapta los casos a los resultados y errores de tu propia lógica.

La suite E2E inicial comprueba la página principal, sus metadatos y enlace, navegación por teclado, reglas automáticas de axe y ausencia de desbordamiento horizontal en dos tamaños de pantalla. Se ejecuta en Chromium, Firefox y WebKit; adapta las expectativas al cambiar el contenido inicial. En CI se usa un trabajador y se reintentan una vez las pruebas fallidas. `npm test` ejecuta únicamente las pruebas unitarias.

## Páginas y layout

La ruta `/` está definida en `src/pages/index.astro`. El layout compartido `src/layouts/Layout.astro` requiere `title` y `description`, acepta `lang` (por defecto `es`) y ofrece un slot `head` para metadatos adicionales. Sus estilos globales establecen tipografía, colores y foco visible; los estilos de la página están limitados a su componente. Consulta las guías de Astro para [rutas](https://docs.astro.build/en/guides/routing/), [componentes](https://docs.astro.build/en/basics/astro-components/) y [estilos](https://docs.astro.build/en/guides/styling/).

El favicon usado por el layout es `public/favicon.svg` y su URL tiene en cuenta `BASE_URL`. Revisa también `public/favicon.ico` al adaptar los recursos de marca.

## Actualización de dependencias

Dependabot revisa semanalmente las dependencias npm y las GitHub Actions según [su configuración](.github/dependabot.yml). Agrupa las actualizaciones menores y parches de npm en un pull request y las de Actions en otro, incluidas sus versiones mayores. Las actualizaciones mayores de npm, incluidas las de `@types/node`, se proponen por separado. Las actualizaciones de seguridad, si están habilitadas en GitHub, se gestionan independientemente de estos grupos y del calendario semanal.

Antes de fusionar un pull request, revisar sus cambios y notas de versión y comprobar que pasan `quality`, `build` y `e2e`. En un grupo de Actions, verificar la CI con todos los cambios combinados; para TypeScript, revisar la compatibilidad con Astro y las herramientas de lint. Contrastar las actualizaciones de `@types/node` con la versión de Node de `.nvmrc` para evitar usar tipos de API que no estén disponibles en el entorno probado.

Las ramas de Dependabot no caducan al terminar la semana: los pull requests pendientes pueden permanecer abiertos y actualizarse. Tras fusionar o cerrar un pull request, revisar si su rama debe eliminarse; la eliminación automática depende de la configuración del repositorio en GitHub.

## Estructura

- `src/pages/` y `src/layouts/`: páginas y layout compartido de Astro.
- `public/`: recursos estáticos, incluidos los favicons.
- `tests/e2e/`: pruebas del sitio compilado con Playwright y axe.
- `tests/unit/`: ubicación de futuras pruebas unitarias.
- `.github/workflows/ci.yml`: verificaciones de integración continua en GitHub Actions.
- `.github/dependabot.yml`: actualizaciones semanales de npm y Actions en GitHub.

## Variables y seguridad

`.env.example` documenta las variables necesarias sin valores sensibles. Copiarlo a `.env` cuando el proyecto requiera variables. Los archivos `.env` están excluidos de Git; nunca añadir secretos al ejemplo ni a archivos públicos. Las variables expuestas al cliente son públicas. Consultar la [guía de variables de Astro](https://docs.astro.build/en/guides/environment-variables/) al incorporarlas.

## Integración y despliegue

El workflow ejecuta formato, lint, tipos, pruebas unitarias, build y E2E en cambios a `main` y pull requests. Configurar las reglas de protección de rama en GitHub para exigir los trabajos `quality`, `build` y `e2e`. Dependabot debe estar habilitado en el repositorio. Los informes de Playwright fallidos se conservan siete días.

`quality` ejecuta formato, lint, comprobación de Astro y pruebas unitarias; `build` genera y guarda `dist/`; `e2e` descarga ese resultado y lo prueba en los tres navegadores. El workflow `Dependency audit` es independiente: ejecuta `npm audit --audit-level=high` semanalmente y bajo demanda, sin modificar dependencias. Su resultado y las alertas de seguridad deben revisarse por separado de la CI de cada pull request.

El proyecto genera actualmente un sitio estático en `dist/`. No hay plataforma de alojamiento ni despliegue automático configurados: elegir proveedor y adaptador solo cuando se conozcan los requisitos. Al establecer CD, añadir previews, gestión de secretos por entorno, verificación tras publicar y un procedimiento de reversión. Las reglas de protección, secret scanning y notificaciones se configuran en GitHub: su estado no queda garantizado por los archivos del repositorio. Consultar la [guía de despliegue de Astro](https://docs.astro.build/en/guides/deploy/).

## Adaptar esta plantilla a un proyecto

1. Cambiar el nombre y la descripción del paquete, la página inicial y el favicon. Actualizar los tests E2E asociados al contenido sustituido.
2. Definir idioma, título y descripción en cada página mediante `Layout`. El slot `head` permite añadir metadatos propios. Configurar dominio, URL canónica, sitemap y política de indexación cuando se conozca el destino; no publicar valores de ejemplo.
3. Añadir solo las variables necesarias a `.env.example`; al necesitarlas, considerar el esquema tipado de `astro:env` y documentar su disponibilidad en cliente y servidor.
4. Elegir hosting y, si se necesita renderizado bajo demanda, el adaptador de Astro apropiado. Adaptar el servidor E2E al runtime y adaptador reales; el preview de Vite de esta plantilla sirve únicamente el build estático.
5. Configurar protección de rama, Dependabot y, si están disponibles, secret scanning y push protection. Definir canal privado de seguridad conforme a [SECURITY.md](SECURITY.md).
6. Revisar la licencia y sus avisos, y definir la política de soporte y el proceso de despliegue y reversión del proyecto derivado.

La guía para colaborar está en [CONTRIBUTING.md](CONTRIBUTING.md).

## Comprobaciones antes de publicar

- Revisar idioma, metadatos, favicon, enlaces, contenido y política de indexación con el dominio definitivo.
- Probar los recorridos críticos en Chromium, Firefox y WebKit, y revisar manualmente teclado, foco, contraste y lector de pantalla. WebKit de Playwright no sustituye una comprobación en Safari.
- Medir el peso de imágenes y JavaScript, así como LCP, INP y CLS en móvil. Establecer presupuestos a partir de páginas representativas y, cuando exista tráfico, completar la medición de laboratorio con datos reales de usuarios.
- Configurar en el proveedor cabeceras de seguridad y caché adecuadas, páginas de error, secretos por entorno, previsualizaciones y publicación. Verificar el sitio publicado y documentar cómo volver al despliegue anterior.
- Revisar las obligaciones de la [licencia MIT](LICENSE) y las condiciones de uso del proyecto derivado.
