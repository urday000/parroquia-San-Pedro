import { auth, db } from './firebase-config.js';
import {
  collection, addDoc, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp,
} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const $ = (s) => document.querySelector(s);
const album = collection(db, 'album');

function estado(texto) {
  $('#album-status').textContent = texto;
}

function urlHttps(texto) {
  try {
    const u = new URL(texto);
    return u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
}

function tarjeta(id, foto) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = foto.url;
  img.alt = foto.nombre || 'Foto del álbum';
  img.className = 'news-image';

  const nombre = document.createElement('p');
  nombre.className = 'muted';
  nombre.textContent = foto.nombre || 'Sin nombre';

  const borrar = document.createElement('button');
  borrar.type = 'button';
  borrar.className = 'danger';
  borrar.textContent = 'Eliminar';
  borrar.addEventListener('click', async () => {
    if (!confirm('¿Eliminar esta foto del álbum?')) return;
    try {
      await deleteDoc(doc(db, 'album', id));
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
    const snap = await getDocs(query(album, orderBy('creado', 'desc')));
    if (snap.empty) {
      const vacio = document.createElement('p');
      vacio.className = 'muted';
      vacio.textContent = 'Todavía no hay fotos en el álbum.';
      lista.append(vacio);
      return;
    }
    snap.forEach((d) => lista.append(tarjeta(d.id, d.data())));
  } catch (e) {
    estado('No se pudo cargar el álbum: ' + e.message);
  }
}

$('#album-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const url = urlHttps($('#album-url').value.trim());
  const nombre = $('#album-nombre').value.trim().slice(0, 100);
  if (!url) {
    estado('Usa una dirección https completa, por ejemplo https://...');
    return;
  }
  estado('Guardando…');
  try {
    await addDoc(album, { url, nombre, creado: serverTimestamp() });
    e.target.reset();
    estado('Foto guardada.');
    await cargar();
  } catch (err) {
    estado('No se pudo guardar: ' + err.message);
  }
});

document.querySelector('[data-tab="album"]').addEventListener('click', cargar);
cargar();
