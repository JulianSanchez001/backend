const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const testimonialController = require('../controllers/testimonialController');

// Rutas públicas
router.get('/public/:countrySlug', testimonialController.publicByCountry);

// Rutas protegidas
router.get('/', authMiddleware, testimonialController.list);
router.post('/', authMiddleware, roleMiddleware('superadmin', 'admin_pais', 'editor'), testimonialController.create);
router.put('/:id', authMiddleware, roleMiddleware('superadmin', 'admin_pais', 'editor'), testimonialController.update);
router.delete('/:id', authMiddleware, roleMiddleware('superadmin', 'admin_pais'), testimonialController.remove);

module.exports = router;
