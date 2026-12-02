# Parroquia V1.2
Proyecto yapacastilla-937d2, base parroquiasanpedro. No desplegar reglas en (default).
1. Activar correo/contraseña en Authentication y crear o reutilizar una cuenta autorizada. Authentication es compartido por el proyecto.
2. Copiar UID de esa cuenta. En Firestore parroquiasanpedro crear administradores/{UID} con activo booleano true.
3. Publicar firestore.rules exclusivamente en parroquiasanpedro. Alternativa CLI desde esta carpeta: firebase deploy --only firestore:parroquiasanpedro --project yapacastilla-937d2
4. Abrir con Live Server y acceder a admin/index.html. Guardar cambios crea gestion/contenido y publicacion/contenido en una transacción. Los borradores quedan privados. Exportar respaldo de V1 si se desea migrar mediante importar JSON.
5. Probar desde otro navegador. No almacenar datos sensibles. Los documentos agregados tienen límite de 1 MiB; migrar a colecciones individuales antes de ampliar módulos. El SDK marca getFirestore con nombre como preview; revisar antes de producción.
No se ha realizado conexión real ni despliegue desde este entorno.

## Actualización V1.2
Antes de reemplazar archivos exporta un respaldo JSON desde el administrador y conserva una copia de la carpeta anterior. Abre la nueva carpeta en Live Server. No cambies Firebase ni sus reglas: los documentos y UID existentes se conservan. En Nuestra comunidad pega la URL directa pública de la foto, verifica la vista previa y guarda. Portada e institución permite cambiar logo y portada; Noticias permite añadir imagen. Los respaldos V1.1 siguen siendo compatibles. No se incluye subida directa a Storage porque el bucket es compartido con otras aplicaciones; usa URLs HTTPS de imágenes ya alojadas. No se ha probado conexión real.
