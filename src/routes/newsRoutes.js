const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const newsController = require('../controllers/newsController');

// Rutas públicas
router.get('/public/:countrySlug', newsController.publicByCountry);
router.get('/public/:countrySlug/:newsSlug', newsController.publicBySlug);

// Rutas protegidas
router.get('/', authMiddleware, newsController.list);
router.post('/', authMiddleware, roleMiddleware('superadmin', 'admin_pais', 'editor'), newsController.create);
router.put('/:id', authMiddleware, roleMiddleware('superadmin', 'admin_pais', 'editor'), newsController.update);
router.delete('/:id', authMiddleware, roleMiddleware('superadmin', 'admin_pais'), newsController.remove);

module.exports = router;
