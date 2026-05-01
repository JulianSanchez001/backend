const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authRepository = require('../repositories/authRepository');

async function login(username, password) {
  const user = await authRepository.findByUsername(username);

  if (!user) throw new Error('Credenciales inválidas');
  if (user.estado !== 'activo') throw new Error('Usuario inactivo');

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) throw new Error('Credenciales inválidas');

  await authRepository.updateLastAccess(user.id);

  const payload = {
    id: user.id,
    username: user.username,
    rol: user.roles?.nombre,
    pais_id: user.pais_id,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '8h' });

  return {
    token,
    user: {
      id: user.id,
      nombre: user.nombre,
      apellido: user.apellido,
      email: user.email,
      username: user.username,
      rol: user.roles?.nombre,
      pais: user.paises?.nombre ?? null,
    },
  };
}

module.exports = { login };
