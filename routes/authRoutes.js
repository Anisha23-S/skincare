const express = require('express');
const router = express.Router();

const { register, login, sendOTP, resetPassword } = require('../controllers/authController');
const { validateRegister, validateLogin } = require('../middlewares/validateUser');

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);

router.post('/forgot-password', sendOTP);
router.post('/reset-password', resetPassword);

module.exports = router;
