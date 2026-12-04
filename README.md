# Parroquia San Pedro de Aplao · Versión 2.0

Página pública y panel de administración en HTML, con Firebase (proyecto parroquia-bc084, base predeterminada) y Vercel para publicar.

## Estructura
- index.html: página pública (secciones, misas, noticias, galería y contacto).
- admin/index.html: panel de administración.
- js/: conexión a Firebase, datos, panel, álbum y galería.
- firestore.rules: reglas de la base de datos.
- firebase.json: configuración de reglas para la CLI.

## Puesta en marcha
1. Firestore: crea la base predeterminada en modo producción, región southamerica-east1.
2. Firestore > Reglas: pega el contenido de firestore.rules y publica.
3. Authentication > Método de acceso: activa Google y Correo electrónico/contraseña.
4. Authentication > Configuración > Dominios autorizados: agrega parroquia-san-pedro-pi.vercel.app.
5. Authentication > Usuarios: copia el UID de la cuenta que administrará el panel.
6. Firestore: crea la colección administradores con un documento cuyo ID sea ese UID y el campo activo en true.
7. Sube el contenido de esta carpeta a Vercel (sin carpetas adicionales).

## Álbum de fotos
En el panel, pestaña "Álbum de fotos", pega la dirección https de una imagen y pulsa "Guardar foto". Firebase guarda solo el enlace; la imagen debe estar alojada en un sitio público. Sin fotos, la galería y su enlace no aparecen.

## Respaldo
El panel permite exportar e importar un respaldo en JSON desde la pestaña "Respaldo".
