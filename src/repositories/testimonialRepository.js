const supabase = require('../config/supabase');

async function findAll(paisId = null) {
  let query = supabase
    .from('testimonios')
    .select('*, paises(nombre, slug), usuarios(nombre, apellido)')
    .order('created_at', { ascending: false });

  if (paisId) query = query.eq('pais_id', paisId);

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return data;
}

async function findPublicByCountry(slug) {
  const { data: pais } = await supabase.from('paises').select('id').eq('slug', slug).single();
  if (!pais) return [];

  const { data, error } = await supabase
    .from('testimonios')
    .select('id, nombre, cargo, empresa, contenido, foto_url, instagram_url, facebook_url, destacado')
    .eq('pais_id', pais.id)
    .eq('estado', 'publicado')
    .order('destacado', { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

async function findById(id) {
  const { data, error } = await supabase.from('testimonios').select('*').eq('id', id).single();
  if (error) return null;
  return data;
}

async function create(testimonialData) {
  const { data, error } = await supabase.from('testimonios').insert(testimonialData).select().single();
  if (error) throw new Error(error.message);
  return data;
}

async function update(id, fields) {
  const { data, error } = await supabase
    .from('testimonios')
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

async function remove(id) {
  const { error } = await supabase.from('testimonios').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

module.exports = { findAll, findPublicByCountry, findById, create, update, remove };
