const authService = require('../services/authService');

async function login(req, res) {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'username y password son requeridos' });
    }

    const result = await authService.login(username, password);
    res.json({ message: 'Inicio de sesión exitoso', ...result });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
}

module.exports = { login };
