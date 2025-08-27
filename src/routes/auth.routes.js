const express = require('express');
const router = express.Router();
const c = require('../controllers/auth.controller');

/**
 * @route POST /api/auth/register
 * @desc Registrar usuario
 */
router.post('/register', c.register);

/**
 * @route POST /api/auth/login
 * @desc Login de usuario
 */
router.post('/login', c.login);

module.exports = router;
