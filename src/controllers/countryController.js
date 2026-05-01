const countryService = require('../services/countryService');

async function list(req, res) {
  try {
    const countries = await countryService.listAll();
    res.json(countries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function listActive(req, res) {
  try {
    const countries = await countryService.listActive();
    res.json(countries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getOne(req, res) {
  try {
    const country = await countryService.getById(req.params.id);
    res.json(country);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

module.exports = { list, listActive, getOne };
