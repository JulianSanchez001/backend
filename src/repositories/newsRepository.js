const supabase = require('../config/supabase');

async function findAll(paisId = null) {
  let query = supabase
    .from('noticias')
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
    .from('noticias')
    .select('id, titulo, slug, resumen, imagen_principal_url, fecha_publicacion, usuarios(nombre)')
    .eq('pais_id', pais.id)
    .eq('estado', 'publicado')
    .order('fecha_publicacion', { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

async function findPublicBySlug(countrySlug, newsSlug) {
  const { data: pais } = await supabase.from('paises').select('id').eq('slug', countrySlug).single();
  if (!pais) return null;

  const { data, error } = await supabase
    .from('noticias')
    .select('*, usuarios(nombre, apellido)')
    .eq('pais_id', pais.id)
    .eq('slug', newsSlug)
    .eq('estado', 'publicado')
    .single();

  if (error) return null;
  return data;
}

async function findById(id) {
  const { data, error } = await supabase.from('noticias').select('*').eq('id', id).single();
  if (error) return null;
  return data;
}

async function create(newsData) {
  const { data, error } = await supabase.from('noticias').insert(newsData).select().single();
  if (error) throw new Error(error.message);
  return data;
}

async function update(id, fields) {
  const { data, error } = await supabase
    .from('noticias')
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
}

async function remove(id) {
  const { error } = await supabase.from('noticias').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

module.exports = { findAll, findPublicByCountry, findPublicBySlug, findById, create, update, remove };
