const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const countryController = require('../controllers/countryController');

router.get('/', authMiddleware, countryController.list);
router.get('/active', authMiddleware, countryController.listActive);
router.get('/:id', authMiddleware, countryController.getOne);

module.exports = router;
