# Seguridad

## Comunicación de vulnerabilidades

No publiques secretos, pruebas de concepto sensibles ni detalles de vulnerabilidades sin corregir en issues públicos. Si el repositorio tiene habilitada la comunicación privada de vulnerabilidades de GitHub, utiliza **Security → Report a vulnerability**. Si no está disponible, contacta al responsable del repositorio por un canal privado acordado.

Incluye una descripción, impacto, pasos para reproducir y versiones afectadas, evitando compartir datos reales de usuarios. Los responsables deben definir el canal y el alcance de soporte de cada proyecto derivado.

## Credenciales y dependencias

Si una credencial se expone, considérala comprometida y revócala o rótala. No basta con eliminarla del último commit. No incluyas secretos en `.env.example`, archivos públicos, informes de pruebas ni artefactos de CI.

Dependabot propone actualizaciones semanales y el workflow de auditoría ejecuta `npm audit --audit-level=high` semanalmente y bajo demanda. Revisa los resultados según exposición, entorno y corrección disponible; una auditoría automática no sustituye una revisión de seguridad. Activa secret scanning y push protection en el repositorio si están disponibles para su plan y visibilidad.
