import { auth } from './firebase-config.js';

const $ = (s) => document.querySelector(s);

function estado(texto) {
  $('#album-status').textContent = texto;
}

async function llamar(ruta, opciones = {}) {
  const usuario = auth.currentUser;
  if (!usuario) throw new Error('Inicia sesión de nuevo.');
  const token = await usuario.getIdToken();
  const r = await fetch(ruta, {
    ...opciones,
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
  });
  const datos = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(datos.error || 'Error ' + r.status);
  return datos;
}

function tarjeta(foto) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = foto.url;
  img.alt = foto.nombre;
  img.className = 'news-image';

  const nombre = document.createElement('p');
  nombre.className = 'muted';
  nombre.textContent = foto.nombre;

  const borrar = document.createElement('button');
  borrar.type = 'button';
  borrar.className = 'danger';
  borrar.textContent = 'Eliminar';
  borrar.addEventListener('click', async () => {
    if (!confirm('¿Eliminar esta foto del álbum?')) return;
    try {
      await llamar('/api/eliminar-imagen?id=' + encodeURIComponent(foto.id), { method: 'DELETE' });
      estado('Foto eliminada.');
      await cargar();
    } catch (e) {
      estado('No se pudo eliminar: ' + e.message);
    }
  });

  card.append(img, nombre, borrar);
  return card;
}

async function cargar() {
  const lista = $('#album-list');
  lista.replaceChildren();
  try {
    const r = await fetch('/api/album');
    const datos = await r.json();
    if (!r.ok) throw new Error(datos.error || 'Error ' + r.status);
    if (!datos.imagenes.length) {
      const vacio = document.createElement('p');
      vacio.className = 'muted';
      vacio.textContent = 'Todavía no hay fotos en el álbum.';
      lista.append(vacio);
      return;
    }
    datos.imagenes.forEach((f) => lista.append(tarjeta(f)));
  } catch (e) {
    estado('No se pudo cargar el álbum: ' + e.message);
  }
}

$('#album-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const url = $('#album-url').value.trim();
  const nombre = $('#album-nombre').value.trim();
  estado('Subiendo a ImageKit…');
  try {
    await llamar('/api/subir-imagen', { method: 'POST', body: JSON.stringify({ url, nombre }) });
    e.target.reset();
    estado('Foto subida a ImageKit.');
    await cargar();
  } catch (err) {
    estado('No se pudo subir: ' + err.message);
  }
});

document.querySelector('[data-tab="album"]').addEventListener('click', cargar);
cargar();
