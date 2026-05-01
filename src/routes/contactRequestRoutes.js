const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const contactRequestController = require('../controllers/contactRequestController');

// Ruta pública: cualquiera puede enviar una solicitud
router.post('/public', contactRequestController.createPublic);

// Rutas protegidas
router.get('/', authMiddleware, contactRequestController.list);
router.put('/:id/status', authMiddleware, roleMiddleware('superadmin', 'admin_pais'), contactRequestController.updateStatus);
router.delete('/:id', authMiddleware, roleMiddleware('superadmin', 'admin_pais'), contactRequestController.remove);

module.exports = router;
