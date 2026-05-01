const bcrypt = require('bcryptjs');
const userRepository = require('../repositories/userRepository');

async function listUsers() {
  return userRepository.findAll();
}

async function getUserById(id) {
  const user = await userRepository.findById(id);
  if (!user) throw new Error('Usuario no encontrado');
  return user;
}

async function createUser({ nombre, apellido, email, username, password, rol_id, pais_id }) {
  const password_hash = await bcrypt.hash(password, 10);
  return userRepository.create({
    nombre,
    apellido,
    email,
    username,
    password_hash,
    rol_id,
    pais_id: pais_id ?? null,
    estado: 'activo',
  });
}

async function updateUser(id, fields) {
  const user = await userRepository.findById(id);
  if (!user) throw new Error('Usuario no encontrado');
  if (fields.password) {
    fields.password_hash = await bcrypt.hash(fields.password, 10);
    delete fields.password;
  }
  return userRepository.update(id, fields);
}

async function toggleStatus(id) {
  const user = await userRepository.findById(id);
  if (!user) throw new Error('Usuario no encontrado');
  const newStatus = user.estado === 'activo' ? 'inactivo' : 'activo';
  return userRepository.update(id, { estado: newStatus });
}

async function deleteUser(id) {
  await userRepository.remove(id);
}

module.exports = { listUsers, getUserById, createUser, updateUser, toggleStatus, deleteUser };
