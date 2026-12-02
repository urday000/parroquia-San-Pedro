const { listarAlbum } = require('../lib/imagekit');

// Público: devuelve las fotos del álbum para la galería.
module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Método no permitido' });
  try {
    const imagenes = await listarAlbum();
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({ imagenes });
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
};
