// Хугацаа нь удахгүй дуусах token үүсгэж, "хугацаа дууссан token → 401" тестийг хийхэд хэрэглэнэ.
// Хэрэглээ: node scripts/create-test-token.js            (5 секунд)
//           node scripts/create-test-token.js 10s admin  (10 секунд, admin эрхтэй)
require('dotenv').config({ quiet: true });
const jwt = require('jsonwebtoken');

const expiresIn = process.argv[2] || '5s';
const role = process.argv[3] || 'student';

const token = jwt.sign({ sub: '0', username: `test-${role}`, role }, process.env.JWT_SECRET, { expiresIn });
console.log(token);
