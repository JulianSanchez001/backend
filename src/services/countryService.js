const countryRepository = require('../repositories/countryRepository');

async function listAll() {
  return countryRepository.findAll();
}

async function listActive() {
  return countryRepository.findActive();
}

async function getById(id) {
  const country = await countryRepository.findById(id);
  if (!country) throw new Error('País no encontrado');
  return country;
}

module.exports = { listAll, listActive, getById };
