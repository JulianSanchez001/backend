const supabase = require('../config/supabase');

async function getMe(req, res) {
  try {
    const { data, error } = await supabase
      .from('usuarios')
      .select('id, nombre, apellido, email, username, estado, ultimo_acceso, roles(nombre), paises(nombre)')
      .eq('id', req.user.id)
      .single();

    if (error || !data) return res.status(404).json({ error: 'Usuario no encontrado' });

    res.json({
      id: data.id,
      nombre: data.nombre,
      apellido: data.apellido,
      email: data.email,
      username: data.username,
      rol: data.roles?.nombre,
      pais: data.paises?.nombre ?? null,
      estado: data.estado,
      ultimo_acceso: data.ultimo_acceso,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getMe };
