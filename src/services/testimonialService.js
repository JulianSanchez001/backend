const testimonialRepository = require('../repositories/testimonialRepository');

async function listTestimonials(user) {
  const paisId = user.rol === 'superadmin' ? null : user.pais_id;
  return testimonialRepository.findAll(paisId);
}

async function getPublicByCountry(slug) {
  return testimonialRepository.findPublicByCountry(slug);
}

async function createTestimonial(user, fields) {
  const effectivePaisId = user.rol === 'superadmin' ? fields.pais_id : user.pais_id;
  return testimonialRepository.create({
    ...fields,
    pais_id: effectivePaisId,
    autor_id: user.id,
    fecha_publicacion: fields.estado === 'publicado' ? new Date().toISOString() : null,
  });
}

async function updateTestimonial(id, fields) {
  const t = await testimonialRepository.findById(id);
  if (!t) throw new Error('Testimonio no encontrado');
  if (fields.estado === 'publicado' && !t.fecha_publicacion) {
    fields.fecha_publicacion = new Date().toISOString();
  }
  return testimonialRepository.update(id, fields);
}

async function deleteTestimonial(id) {
  await testimonialRepository.remove(id);
}

module.exports = { listTestimonials, getPublicByCountry, createTestimonial, updateTestimonial, deleteTestimonial };
