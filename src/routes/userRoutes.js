const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const userController = require('../controllers/userController');

router.use(authMiddleware, roleMiddleware('superadmin'));

router.get('/', userController.list);
router.get('/:id', userController.getOne);
router.post('/', userController.create);
router.put('/:id', userController.update);
router.patch('/:id/status', userController.toggleStatus);
router.delete('/:id', userController.remove);

module.exports = router;
