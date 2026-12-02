const PROYECTO = 'yapacastilla-937d2';
const BASE_DATOS = 'parroquiasanpedro';

function uidDelToken(token) {
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));
    return payload.sub || null;
  } catch {
    return null;
  }
}

// Comprueba que quien llama es un administrador activo.
// Firestore valida el token: si no es válido o no coincide con el UID, la lectura falla.
async function esAdmin(req) {
  const cabecera = req.headers.authorization || '';
  const coincidencia = cabecera.match(/^Bearer (.+)$/);
  if (!coincidencia) return false;
  const token = coincidencia[1];
  const uid = uidDelToken(token);
  if (!uid) return false;
  const url = `https://firestore.googleapis.com/v1/projects/${PROYECTO}/databases/${BASE_DATOS}/documents/administradores/${uid}`;
  const r = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
  if (!r.ok) return false;
  const doc = await r.json();
  return doc.fields?.activo?.booleanValue === true;
}

module.exports = { esAdmin };
