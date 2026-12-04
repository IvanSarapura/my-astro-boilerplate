# Seguridad

## Comunicación de vulnerabilidades

No publiques secretos, pruebas de concepto sensibles ni detalles de vulnerabilidades sin corregir en issues públicos. Para esta plantilla, utiliza el [formulario privado de GitHub](https://github.com/IvanSarapura/my-astro-boilerplate/security/advisories/new), si el reporte privado está habilitado. Si no está disponible, contacta al responsable por un canal privado antes de compartir detalles. Los responsables de proyectos derivados deben sustituir este enlace por su propio canal.

Incluye una descripción, impacto, pasos para reproducir y versiones afectadas, evitando compartir datos reales de usuarios. La plantilla se mantiene en su rama principal; no se garantiza soporte para versiones anteriores. Los responsables deben definir el canal y el alcance de soporte de cada proyecto derivado.

## Credenciales y dependencias

Si una credencial se expone, considérala comprometida y revócala o rótala. No basta con eliminarla del último commit. No incluyas secretos en `.env.example`, archivos públicos, informes de pruebas ni artefactos de CI.

Dependabot propone actualizaciones semanales y el workflow de auditoría ejecuta `npm audit --audit-level=high` semanalmente y bajo demanda. Revisa los resultados según exposición, entorno y corrección disponible; una auditoría automática no sustituye una revisión de seguridad. Activa secret scanning y push protection en el repositorio si están disponibles para su plan y visibilidad.
