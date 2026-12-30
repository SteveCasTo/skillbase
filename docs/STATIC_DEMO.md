# Versión de demostración estática

- La rama `fullstack` y la etiqueta `v1.0.0-fullstack` deben apuntar al SHA anterior a la conversión, `a86e29027cb36f6992e89fa3bba92d33b33f4953`. No modificar ni borrar la base de datos.
- `master` reutiliza la interfaz pública y la identidad visual. Astro compila exclusivamente las rutas de `src/demo/pages` como HTML estático; el middleware de autenticación y los endpoints del producto completo no se ejecutan.
- `src/demo/data.ts` contiene cursos inventados. Los paneles simulan acciones en el navegador, sin autenticación real. El código de certificado de ejemplo no verifica credenciales reales. No se solicitan nombres, documentos o correos reales.
- El workflow demo no aplica migraciones y no tiene jobs de carga de datos de producción. Mantiene el gate de compilación y pruebas demo antes del despliegue Vercel. La versión original mantiene sus workflows en `fullstack`.
- Revisar protección de ramas y los checks requeridos en GitHub antes de promover: si los checks originales son obligatorios, actualizar su configuración a los checks demo sin desactivar protección. El entorno Vercel existente debe usar la rama `master`, `dist` y las credenciales Vercel ya configuradas; no se requieren credenciales Supabase.
- Las ilustraciones editoriales de cursos son vectores integrados en el componente visual y se ajustan por encuadre central. El hero y pie mantienen las variantes de arte optimizadas y separadas de desktop/móvil ya existentes. No se generaron fotos nuevas en este cambio.
