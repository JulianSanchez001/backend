const supabase = require('../config/supabase');

async function findAll() {
  const { data, error } = await supabase
    .from('usuarios')
    .select('id, nombre, apellido, email, username, estado, ultimo_acceso, rol_id, pais_id, roles(nombre), paises(nombre)')
    .order('id');
  if (error) throw new Error(error.message);
  return data;
}

async function findById(id) {
  const { data, error } = await supabase
    .from('usuarios')
    .select('id, nombre, apellido, email, username, estado, ultimo_acceso, rol_id, pais_id, roles(nombre), paises(nombre)')
    .eq('id', id)
    .single();
  if (error) return null;
  return data;
}

async function create(userData) {
  const { data, error } = await supabase
    .from('usuarios')
    .insert(userData)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

async function update(id, fields) {
  const { data, error } = await supabase
    .from('usuarios')
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

async function remove(id) {
  const { error } = await supabase.from('usuarios').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

module.exports = { findAll, findById, create, update, remove };
