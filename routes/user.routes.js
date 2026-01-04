const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controllers');

router.post('/create',userController.createUser);
router.get('/',userController.getUsers);

module.exports = router;