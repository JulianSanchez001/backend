const userService = require('../services/userService');

async function list(req, res) {
  try {
    const users = await userService.listUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getOne(req, res) {
  try {
    const user = await userService.getUserById(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

async function create(req, res) {
  try {
    const { nombre, apellido, email, username, password, rol_id, pais_id } = req.body;
    if (!nombre || !apellido || !email || !username || !password || !rol_id) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }
    const user = await userService.createUser({ nombre, apellido, email, username, password, rol_id, pais_id });
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function toggleStatus(req, res) {
  try {
    const user = await userService.toggleStatus(req.params.id);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function remove(req, res) {
  try {
    await userService.deleteUser(req.params.id);
    res.json({ message: 'Usuario eliminado' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

module.exports = { list, getOne, create, update, toggleStatus, remove };
