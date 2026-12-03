import { db } from './firebase-config.js';
import { collection, getDocs, orderBy, query } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';

const seccion = document.getElementById('galeria');
const contenedor = document.getElementById('collage');
const visor = document.getElementById('visor');
const visorImg = document.getElementById('visor-img');

document.getElementById('visor-cerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });

// Si no hay fotos, se oculta la sección y su enlace en el menú.
function quitarGaleria() {
  document.querySelectorAll('a[href="#galeria"]').forEach((a) => a.remove());
  if (seccion) seccion.remove();
  if (location.hash === '#galeria') location.hash = '#inicio';
}

function abrirFoto(foto, alt) {
  visorImg.src = foto;
  visorImg.alt = alt;
  visor.showModal();
}

function construir(fotos) {
  contenedor.replaceChildren();
  fotos.forEach((f, i) => {
    const celda = document.createElement('button');
    celda.type = 'button';
    celda.className = 'foto-celda' + (i % 5 === 0 ? ' destacada' : '');
    celda.setAttribute('aria-label', `Ver foto ${i + 1} de ${fotos.length}`);
    const img = document.createElement('img');
    img.src = f.url;
    img.alt = f.nombre || 'Foto de la parroquia';
    img.loading = 'lazy';
    celda.append(img);
    celda.addEventListener('click', () => abrirFoto(f.url, img.alt));
    contenedor.append(celda);
  });
}

async function cargar() {
  try {
    const snap = await getDocs(query(collection(db, 'album'), orderBy('creado', 'desc')));
    const fotos = snap.docs
      .map((d) => d.data())
      .filter((d) => typeof d.url === 'string' && d.url.startsWith('https://'));
    if (!fotos.length) return quitarGaleria();
    construir(fotos);
  } catch (e) {
    quitarGaleria();
  }
}

cargar();
