const supabase = require('../config/supabase');

async function findByUsername(username) {
  const { data, error } = await supabase
    .from('usuarios')
    .select('id, nombre, apellido, email, username, password_hash, estado, ultimo_acceso, rol_id, pais_id, roles(nombre), paises(nombre)')
    .eq('username', username)
    .single();

  if (error) return null;
  return data;
}

async function updateLastAccess(userId) {
  await supabase
    .from('usuarios')
    .update({ ultimo_acceso: new Date().toISOString() })
    .eq('id', userId);
}

module.exports = { findByUsername, updateLastAccess };
