require('dotenv').config();
const bcrypt = require('bcryptjs');
const supabase = require('../config/supabase');

async function debug() {
  console.log('\n--- 1. Conexión Supabase ---');
  console.log('URL:', process.env.SUPABASE_URL);

  console.log('\n--- 2. Usuarios en DB ---');
  const { data, error } = await supabase
    .from('usuarios')
    .select('id, username, estado, password_hash');

  if (error) {
    console.error('Error al consultar usuarios:', error.message, error.code);
    return;
  }

  if (!data || data.length === 0) {
    console.log('No hay usuarios en la tabla.');
    return;
  }

  data.forEach(u => {
    console.log(`  username: "${u.username}" | estado: ${u.estado} | hash: ${u.password_hash?.slice(0, 20)}...`);
  });

  console.log('\n--- 3. Verificación de contraseña ---');
  const superadmin = data.find(u => u.username === 'superadmin');
  if (!superadmin) {
    console.log('No existe usuario con username "superadmin"');
    return;
  }

  const valid = await bcrypt.compare('123456', superadmin.password_hash);
  console.log('bcrypt.compare("123456", hash) =>', valid);
}

debug().catch(console.error);
