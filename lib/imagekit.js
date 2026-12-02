const CARPETA = '/parroquia/album';

function cabeceraAuth() {
  const clave = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!clave) throw new Error('Falta la variable IMAGEKIT_PRIVATE_KEY en Vercel');
  return 'Basic ' + Buffer.from(clave + ':').toString('base64');
}

async function subirDesdeUrl(urlImagen, nombre) {
  const cuerpo = new FormData();
  cuerpo.append('file', urlImagen);
  cuerpo.append('fileName', nombre);
  cuerpo.append('folder', CARPETA);
  cuerpo.append('useUniqueFileName', 'true');
  const r = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
    method: 'POST',
    headers: { Authorization: cabeceraAuth() },
    body: cuerpo,
  });
  const datos = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(datos.message || 'ImageKit rechazó la subida');
  return { id: datos.fileId, url: datos.url, nombre: datos.name };
}

async function listarAlbum() {
  const r = await fetch(
    `https://api.imagekit.io/v1/files?path=${encodeURIComponent(CARPETA)}&type=file`,
    { headers: { Authorization: cabeceraAuth() } }
  );
  if (!r.ok) throw new Error('No se pudo leer el álbum en ImageKit');
  const archivos = await r.json();
  return archivos.map((f) => ({ id: f.fileId, url: f.url, nombre: f.name }));
}

async function eliminarArchivo(fileId) {
  const r = await fetch(`https://api.imagekit.io/v1/files/${fileId}`, {
    method: 'DELETE',
    headers: { Authorization: cabeceraAuth() },
  });
  if (!r.ok) throw new Error('ImageKit no pudo eliminar la foto');
}

module.exports = { subirDesdeUrl, listarAlbum, eliminarArchivo };
