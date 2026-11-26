// /auth
const express = require('express');
const controller = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.post('/register', controller.register); // hund bugdend neelttei
router.post('/login', controller.login); // hund bugdend neelttei
router.get('/me', authenticateToken, controller.me); // token-oos hereglegchiin medeelel (frontend refresh hiihed)

module.exports = router;
