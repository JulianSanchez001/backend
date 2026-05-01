const testimonialService = require('../services/testimonialService');

async function list(req, res) {
  try {
    const testimonials = await testimonialService.listTestimonials(req.user);
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function publicByCountry(req, res) {
  try {
    const testimonials = await testimonialService.getPublicByCountry(req.params.countrySlug);
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function create(req, res) {
  try {
    const { pais_id, nombre, cargo, empresa, contenido, foto_url, instagram_url, facebook_url, estado, destacado } = req.body;
    if (!nombre || !contenido || !foto_url) {
      return res.status(400).json({ error: 'nombre, contenido y foto_url son requeridos' });
    }
    const t = await testimonialService.createTestimonial(req.user, {
      pais_id, nombre, cargo, empresa, contenido, foto_url,
      instagram_url: instagram_url ?? null,
      facebook_url: facebook_url ?? null,
      estado: estado ?? 'borrador',
      destacado: destacado ?? false,
    });
    res.status(201).json(t);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const t = await testimonialService.updateTestimonial(req.params.id, req.body);
    res.json(t);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    await testimonialService.deleteTestimonial(req.params.id);
    res.json({ message: 'Testimonio eliminado' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { list, publicByCountry, create, update, remove };
