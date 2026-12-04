# Contribuir

## Preparación

Selecciona la versión de Node de `.nvmrc` e instala dependencias con `npm ci`. La guía de inicio y los comandos están en [README.md](README.md). Usa `npm run dev` para iniciar el servidor en primer plano o `npm run dev:background` para ejecutarlo en segundo plano; en este último caso, puedes gestionarlo con `npm run dev:status`, `npm run dev:logs` y `npm run dev:stop`.

## Cambios y pruebas

1. Describe el problema y mantén cada cambio enfocado.
2. Añade pruebas para el comportamiento o riesgo modificado. Usa Vitest para lógica aislada y Playwright para recorridos de usuario, accesibilidad y comportamiento en navegador.
3. Ejecuta `npm run format:check`, `npm run lint`, `npm run check`, `npm run test:unit` y `npm run test:e2e`. Para esta última prueba instala Chromium, Firefox y WebKit siguiendo el README. Si solo puedes ejecutar un navegador, indícalo en el pull request.
4. Abre un pull request con el propósito, la validación realizada y las limitaciones. Incluye evidencia visual cuando ayude a revisar cambios de interfaz.

La revisión automática complementa la revisión humana. Comprueba manualmente el teclado, los estados de foco y los flujos relevantes al modificar una interfaz; axe no detecta todos los problemas de accesibilidad. Evita incluir secretos en archivos, capturas o logs.

## Dependencias y configuración

Actualiza `package-lock.json` junto con `package.json`; verifica instalaciones con `npm ci`. Revisa los avisos de Dependabot y `npm audit`, evaluando alcance y mitigación antes de aplicar cambios importantes. La política de agrupación y las comprobaciones para cambios de dependencias están en el [README](README.md#actualización-de-dependencias). Si agregas variables, actualiza `.env.example` sin valores reales y distingue las que se exponen al navegador.
