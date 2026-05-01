const contactRequestRepository = require('../repositories/contactRequestRepository');

const VALID_FINALIDADES = ['Servicio', 'Programa EDIFICA', 'Shows y conferencias'];
const VALID_ESTADOS = ['pendiente', 'en_proceso', 'gestionada', 'cerrada'];

async function listRequests(user) {
  const paisId = user.rol === 'superadmin' ? null : user.pais_id;
  return contactRequestRepository.findAll(paisId);
}

async function createPublicRequest({ pais_id, nombre, correo, telefono, finalidad, mensaje }) {
  if (!VALID_FINALIDADES.includes(finalidad)) {
    throw new Error(`finalidad inválida. Opciones: ${VALID_FINALIDADES.join(', ')}`);
  }
  return contactRequestRepository.create({
    pais_id,
    nombre,
    correo,
    telefono,
    finalidad,
    mensaje: mensaje ?? null,
    estado: 'pendiente',
  });
}

async function changeStatus(id, { estado, observaciones_admin }, userId) {
  if (!VALID_ESTADOS.includes(estado)) {
    throw new Error(`estado inválido. Opciones: ${VALID_ESTADOS.join(', ')}`);
  }
  const request = await contactRequestRepository.findById(id);
  if (!request) throw new Error('Solicitud no encontrada');
  return contactRequestRepository.updateStatus(id, { estado, observaciones_admin, gestionado_por: userId });
}

async function deleteRequest(id) {
  await contactRequestRepository.remove(id);
}

module.exports = { listRequests, createPublicRequest, changeStatus, deleteRequest };
