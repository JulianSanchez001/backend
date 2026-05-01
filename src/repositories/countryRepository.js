const supabase = require('../config/supabase');

async function findAll() {
  const { data, error } = await supabase.from('paises').select('*').order('nombre');
  if (error) throw new Error(error.message);
  return data;
}

async function findActive() {
  const { data, error } = await supabase
    .from('paises')
    .select('*')
    .eq('estado', 'activo')
    .order('nombre');
  if (error) throw new Error(error.message);
  return data;
}

async function findById(id) {
  const { data, error } = await supabase.from('paises').select('*').eq('id', id).single();
  if (error) return null;
  return data;
}

async function findBySlug(slug) {
  const { data, error } = await supabase.from('paises').select('*').eq('slug', slug).single();
  if (error) return null;
  return data;
}

module.exports = { findAll, findActive, findById, findBySlug };
