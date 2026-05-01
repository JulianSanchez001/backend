const newsRepository = require('../repositories/newsRepository');

function generateSlug(titulo) {
  return titulo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

async function listNews(user) {
  const paisId = user.rol === 'superadmin' ? null : user.pais_id;
  return newsRepository.findAll(paisId);
}

async function getPublicByCountry(slug) {
  return newsRepository.findPublicByCountry(slug);
}

async function getPublicBySlug(countrySlug, newsSlug) {
  const news = await newsRepository.findPublicBySlug(countrySlug, newsSlug);
  if (!news) throw new Error('Noticia no encontrada');
  return news;
}

async function createNews(user, { pais_id, titulo, resumen, contenido, imagen_principal_url, estado }) {
  const effectivePaisId = user.rol === 'superadmin' ? pais_id : user.pais_id;
  const slug = generateSlug(titulo);
  return newsRepository.create({
    pais_id: effectivePaisId,
    titulo,
    slug,
    resumen,
    contenido,
    imagen_principal_url: imagen_principal_url ?? null,
    autor_id: user.id,
    estado: estado ?? 'borrador',
    fecha_publicacion: estado === 'publicado' ? new Date().toISOString() : null,
  });
}

async function updateNews(id, fields) {
  const news = await newsRepository.findById(id);
  if (!news) throw new Error('Noticia no encontrada');
  if (fields.titulo) fields.slug = generateSlug(fields.titulo);
  if (fields.estado === 'publicado' && !news.fecha_publicacion) {
    fields.fecha_publicacion = new Date().toISOString();
  }
  return newsRepository.update(id, fields);
}

async function deleteNews(id) {
  await newsRepository.remove(id);
}

module.exports = { listNews, getPublicByCountry, getPublicBySlug, createNews, updateNews, deleteNews };
