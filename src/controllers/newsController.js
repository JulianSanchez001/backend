const newsService = require('../services/newsService');

async function list(req, res) {
  try {
    const news = await newsService.listNews(req.user);
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function publicByCountry(req, res) {
  try {
    const news = await newsService.getPublicByCountry(req.params.countrySlug);
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function publicBySlug(req, res) {
  try {
    const news = await newsService.getPublicBySlug(req.params.countrySlug, req.params.newsSlug);
    res.json(news);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

async function create(req, res) {
  try {
    const { pais_id, titulo, resumen, contenido, imagen_principal_url, estado } = req.body;
    if (!titulo || !resumen || !contenido) {
      return res.status(400).json({ error: 'titulo, resumen y contenido son requeridos' });
    }
    const news = await newsService.createNews(req.user, { pais_id, titulo, resumen, contenido, imagen_principal_url, estado });
    res.status(201).json(news);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const news = await newsService.updateNews(req.params.id, req.body);
    res.json(news);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    await newsService.deleteNews(req.params.id);
    res.json({ message: 'Noticia eliminada' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { list, publicByCountry, publicBySlug, create, update, remove };
