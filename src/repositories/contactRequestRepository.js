const supabase = require('../config/supabase');

async function findAll(paisId = null) {
  let query = supabase
    .from('solicitudes_contacto')
    .select('*, paises(nombre, slug)')
    .order('created_at', { ascending: false });

  if (paisId) query = query.eq('pais_id', paisId);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

async function findById(id) {
  const { data, error } = await supabase.from('solicitudes_contacto').select('*').eq('id', id).single();
  if (error) return null;
  return data;
}

async function create(requestData) {
  const { data, error } = await supabase.from('solicitudes_contacto').insert(requestData).select().single();
  if (error) throw new Error(error.message);
  return data;
}

async function updateStatus(id, { estado, observaciones_admin, gestionado_por }) {
  const { data, error } = await supabase
    .from('solicitudes_contacto')
    .update({
      estado,
      observaciones_admin: observaciones_admin ?? null,
      gestionado_por,
      fecha_gestion: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

async function remove(id) {
  const { error } = await supabase.from('solicitudes_contacto').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

module.exports = { findAll, findById, create, updateStatus, remove };
