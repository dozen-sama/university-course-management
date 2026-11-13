// /auth
const express = require('express');
const controller = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/register', controller.register); // нийтэд нээлттэй
router.post('/login', controller.login); // нийтэд нээлттэй
router.get('/me', authenticateToken, controller.me); // token-оос хэрэглэгчийн мэдээлэл (frontend refresh хийхэд)

module.exports = router;
