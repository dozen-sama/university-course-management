// udahgui duusah token uusgeed "hugatsaa duussan token -> 401" testend hereglene
// hereglee: node scripts/create-test-token.js            (5 second)
//          node scripts/create-test-token.js 10s admin  (10 second, admin erhtei)
require('dotenv').config({ quiet: true });
const jwt = require('jsonwebtoken');

const expiresIn = process.argv[2] || '5s';
const role = process.argv[3] || 'student';

const token = jwt.sign({ sub: '0', username: `test-${role}`, role }, process.env.JWT_SECRET, { expiresIn });
console.log(token);
