// Lectura del día: se consulta cada vez que se abre la página, así cambia sola cada día.
// Fuente: Catholic Readings API (datos alineados con USCCB), sin clave y con CORS habilitado.
const BASE = 'https://cpbjr.github.io/catholic-readings-api';
const FUENTE = 'https://bible.usccb.org/daily-bible-reading';

const seccion = document.getElementById('lectura');
const fechaEl = document.getElementById('lectura-fecha');
const contenido = document.getElementById('lectura-contenido');

// Fecha de hoy en Perú, para que el día cambie a medianoche de Lima
function fechaLima() {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  const v = (t) => partes.find((p) => p.type === t).value;
  return { anio: v('year'), mes: v('month'), dia: v('day') };
}

function textoDe(valor) {
  if (typeof valor === 'string') return valor;
  if (Array.isArray(valor)) return valor.map(textoDe).join('\n');
  if (valor && typeof valor === 'object') {
    const t = valor.text || valor.body || valor.content || valor.texto || valor.reference;
    return t ? textoDe(t) : '';
  }
  return '';
}

// Busca las partes de la misa en cualquier nivel del JSON
function buscarLecturas(data) {
  const etiquetas = [
    [/first|primera/i, 'Primera lectura'],
    [/psalm|salmo/i, 'Salmo responsorial'],
    [/second|segunda/i, 'Segunda lectura'],
    [/alleluia|aleluya/i, 'Aleluya'],
    [/gospel|evangelio/i, 'Evangelio'],
  ];
  const fuentes = [data, data.readings, data.lecturas, data.lectionary].filter((x) => x && typeof x === 'object');
  const resultado = [];
  const usados = new Set();
  for (const fuente of fuentes) {
    for (const [clave, valor] of Object.entries(fuente)) {
      const etiqueta = etiquetas.find(([re]) => re.test(clave));
      if (!etiqueta || usados.has(etiqueta[1])) continue;
      const texto = textoDe(valor).trim();
      if (!texto) continue;
      usados.add(etiqueta[1]);
      resultado.push({ titulo: etiqueta[1], texto });
    }
  }
  return resultado;
}

function mostrarFallback(mensaje) {
  contenido.replaceChildren();
  const p = document.createElement('p');
  p.textContent = mensaje;
  const enlace = document.createElement('a');
  enlace.href = FUENTE;
  enlace.target = '_blank';
  enlace.rel = 'noopener';
  enlace.textContent = 'Ver las lecturas de hoy en USCCB';
  contenido.append(p, enlace);
}

async function cargar() {
  const { anio, mes, dia } = fechaLima();
  fechaEl.textContent = new Intl.DateTimeFormat('es-PE', {
    timeZone: 'America/Lima', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  }).format(new Date());

  try {
    const r = await fetch(`${BASE}/readings/${anio}/${mes}-${dia}.json`);
    if (!r.ok) throw new Error('Respuesta ' + r.status);
    const data = await r.json();
    const partes = buscarLecturas(data);
    if (!partes.length) throw new Error('Formato no reconocido');

    contenido.replaceChildren();
    for (const parte of partes) {
      const bloque = document.createElement('div');
      bloque.className = 'lectura-bloque';
      const h3 = document.createElement('h3');
      h3.textContent = parte.titulo;
      const p = document.createElement('p');
      p.className = 'lectura-texto';
      p.textContent = parte.texto;
      bloque.append(h3, p);
      contenido.append(bloque);
    }
  } catch (e) {
    mostrarFallback('No pudimos cargar las lecturas de hoy. Puedes consultarlas en el siguiente enlace.');
  }
}

if (seccion) cargar();
