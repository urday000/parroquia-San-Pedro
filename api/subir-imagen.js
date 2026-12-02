const { esAdmin } = require('../lib/seguridad');
const { subirDesdeUrl } = require('../lib/imagekit');

// Solo administradores: toma una URL pública de imagen y la guarda en ImageKit.
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  if (!(await esAdmin(req))) return res.status(403).json({ error: 'No autorizado' });

  const { url, nombre } = req.body || {};
  let direccion;
  try {
    direccion = new URL(url);
  } catch {
    return res.status(400).json({ error: 'La dirección de la imagen no es válida' });
  }
  if (!['https:', 'http:'].includes(direccion.protocol)) {
    return res.status(400).json({ error: 'Usa una dirección http o https' });
  }

  const base = (nombre || direccion.pathname.split('/').pop() || 'foto').replace(/[^\w.-]/g, '_').slice(0, 80);
  try {
    const foto = await subirDesdeUrl(direccion.href, base || 'foto');
    return res.status(201).json(foto);
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
};
