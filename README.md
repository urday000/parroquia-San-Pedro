# Parroquia V1.2
Proyecto registro-personas-1efc5, base parroquiasanpedro. No desplegar reglas en (default).
1. Activar correo/contraseña en Authentication y crear o reutilizar una cuenta autorizada. Authentication es compartido por el proyecto.
2. Copiar UID de esa cuenta. En Firestore parroquiasanpedro crear administradores/{UID} con activo booleano true.
3. Publicar firestore.rules exclusivamente en parroquiasanpedro. Alternativa CLI desde esta carpeta: firebase deploy --only firestore:parroquiasanpedro --project registro-personas-1efc5
4. Abrir con Live Server y acceder a admin/index.html. Guardar cambios crea gestion/contenido y publicacion/contenido en una transacción. Los borradores quedan privados. Exportar respaldo de V1 si se desea migrar mediante importar JSON.
5. Probar desde otro navegador. No almacenar datos sensibles. Los documentos agregados tienen límite de 1 MiB; migrar a colecciones individuales antes de ampliar módulos. El SDK marca getFirestore con nombre como preview; revisar antes de producción.
No se ha realizado conexión real ni despliegue desde este entorno.

## Actualización V1.2
Antes de reemplazar archivos exporta un respaldo JSON desde el administrador y conserva una copia de la carpeta anterior. Abre la nueva carpeta en Live Server. No cambies Firebase ni sus reglas: los documentos y UID existentes se conservan. En Nuestra comunidad pega la URL directa pública de la foto, verifica la vista previa y guarda. Portada e institución permite cambiar logo y portada; Noticias permite añadir imagen. Los respaldos V1.1 siguen siendo compatibles. No se incluye subida directa a Storage porque el bucket es compartido con otras aplicaciones; usa URLs HTTPS de imágenes ya alojadas. No se ha probado conexión real.

## Actualización V1.3
Solo cambia index.html. Reemplaza el archivo y conserva el resto de la carpeta (css/style.css, js/, admin/, firestore.rules y firebase.json sin cambios). No hay cambios en Firebase ni en las reglas. La navegación muestra cada sección por separado en la misma página, con menú móvil y botón para volver arriba. Antes de publicar, prueba en Live Server desde escritorio y teléfono.

## Actualización V1.4: álbum con ImageKit
Las fotos del álbum se guardan en ImageKit (carpeta parroquia/album). Firestore no almacena imágenes. Requiere desplegar el proyecto en Vercel con la carpeta api/ y lib/.
1. En ImageKit, Developer options, copia la clave privada. Solo la puede ver el titular de la cuenta.
2. En Vercel, Settings, Environment Variables: crea IMAGEKIT_PRIVATE_KEY con esa clave y vuelve a desplegar. Nunca la pongas en el código ni en el repositorio.
3. Las funciones comprueban en Firestore que quien llama está en administradores con activo true. Las reglas no cambian.
4. La galería y el panel usan /api/album, por lo que solo funcionan en la dirección de Vercel. Con Live Server se muestran las fotos de respaldo.
5. Si el sitio cambia de dominio, las funciones siguen funcionando desde el mismo proyecto de Vercel.

## Actualización V1.5: álbum con URL en Firebase
Las fotos del álbum ya no usan ImageKit ni Vercel. El panel guarda la dirección (URL) de cada foto en la colección album de Firestore, base parroquiasanpedro.
1. Sustituye las carpetas y archivos por los de V1.5. Borra las carpetas api/ y lib/ si existían.
2. Publica firestore.rules en la base parroquiasanpedro. Esta versión sí cambia las reglas, porque añade la colección album: lectura pública y escritura solo para administradores con URL https.
   Desde la consola: Firestore > base parroquiasanpedro > Reglas > pegar el contenido > Publicar.
   Desde CLI en esta carpeta: firebase deploy --only firestore:parroquiasanpedro --project registro-personas-1efc5
3. Abre el panel, entra a Álbum de fotos, pega la URL https de una imagen y pulsa Guardar foto.
4. Las imágenes deben estar alojadas en un sitio público (por ejemplo ImageKit, Google Drive con enlace directo, o cualquier hosting). Firebase solo guarda el enlace.
5. Sin fotos en el álbum, la galería y su enlace no aparecen en la página pública.

## Actualización V1.6: nuevo proyecto de Firebase
La conexión ahora apunta a registro-personas-1efc5 (archivo js/firebase-config.js). Antes de usar el panel:
1. En ese proyecto, crea la base de datos Firestore llamada parroquiasanpedro (no la default).
2. Activa Authentication con correo y contraseña y crea el usuario administrador.
3. En la base parroquiasanpedro, crea el documento administradores/{UID del administrador} con el campo activo en true.
4. Publica firestore.rules en esa base de datos.
5. Los datos de yapacastilla-937d2 no se copian solos. Si quieres recuperar contenido, restáuralo con el respaldo JSON desde el panel.

## Actualización V1.7: acceso con Google
El panel admite inicio de sesión con correo y contraseña, y con cuenta de Google.
1. En la consola de Firebase, proyecto registro-personas-1efc5, ve a Authentication > Método de acceso y activa Google. Elige un correo de soporte y guarda.
2. En Authentication > Configuración > Dominios autorizados, agrega el dominio donde se publica la página (por ejemplo tu-sitio.vercel.app). localhost ya viene autorizado para pruebas.
3. La primera vez que entres con Google, el panel mostrará "Usuario sin autorización parroquial". Eso es normal: copia el UID de esa cuenta en Authentication > Usuarios y crea administradores/{UID} con activo en true, como en los pasos anteriores.
