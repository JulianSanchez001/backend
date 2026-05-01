const contactRequestService = require('../services/contactRequestService');

async function list(req, res) {
  try {
    const requests = await contactRequestService.listRequests(req.user);
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createPublic(req, res) {
  try {
    const { pais_id, nombre, correo, telefono, finalidad, mensaje } = req.body;
    if (!pais_id || !nombre || !correo || !telefono || !finalidad) {
      return res.status(400).json({ error: 'pais_id, nombre, correo, telefono y finalidad son requeridos' });
    }
    const request = await contactRequestService.createPublicRequest({ pais_id, nombre, correo, telefono, finalidad, mensaje });
    res.status(201).json({ message: 'Solicitud enviada correctamente', data: request });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function updateStatus(req, res) {
  try {
    const { estado, observaciones_admin } = req.body;
    if (!estado) return res.status(400).json({ error: 'estado es requerido' });
    const request = await contactRequestService.changeStatus(req.params.id, { estado, observaciones_admin }, req.user.id);
    res.json(request);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    await contactRequestService.deleteRequest(req.params.id);
    res.json({ message: 'Solicitud eliminada' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { list, createPublic, updateStatus, remove };
