function getPanel(req, res) {
  res.json({
    message: 'Bienvenido al panel de administración',
    user: req.user,
  });
}

module.exports = { getPanel };
