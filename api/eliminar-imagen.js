const { esAdmin } = require('../lib/seguridad');
const { eliminarArchivo } = require('../lib/imagekit');

// Solo administradores: elimina una foto del álbum en ImageKit.
module.exports = async function handler(req, res) {
  if (req.method !== 'DELETE') return res.status(405).json({ error: 'Método no permitido' });
  if (!(await esAdmin(req))) return res.status(403).json({ error: 'No autorizado' });

  const id = String(req.query.id || '');
  if (!/^[a-zA-Z0-9]+$/.test(id)) return res.status(400).json({ error: 'Identificador inválido' });

  try {
    await eliminarArchivo(id);
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
};
