require('dotenv').config();
const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');

async function createSuperAdmin() {
  const { data: rol, error: rolError } = await supabase
    .from('roles')
    .select('id')
    .eq('nombre', 'superadmin')
    .single();

  if (rolError || !rol) {
    console.error('Error: no se encontró el rol superadmin. Asegúrate de haber ejecutado el SQL inicial.');
    process.exit(1);
  }

  const password_hash = await bcrypt.hash('123456', 10);

  const { data, error } = await supabase
    .from('usuarios')
    .insert({
      nombre: 'Andres',
      apellido: 'Estepa',
      email: 'andres@demo.com',
      username: 'superadmin',
      password_hash,
      rol_id: rol.id,
      pais_id: null,
      estado: 'activo',
    })
    .select()
    .single();

  if (error) {
    console.error('Error creando superadmin:', error.message);
    process.exit(1);
  }

  console.log('Superadmin creado exitosamente:', data);
  process.exit(0);
}

createSuperAdmin();
