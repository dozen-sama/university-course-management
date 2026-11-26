// turshiltiin hereglegchdiig data/users.json-d uusgene: npm run seed-users
// password-iig il text-eer bish, zuvhun bcrypt hash helbereer hadgalna
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// turshiltiin passwordnuud (reports/lab03-04.md-d bichsen)
const users = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'teacher1', password: 'teacher123', role: 'teacher' },
  { username: 'student1', password: 'student123', role: 'student' },
];

const SALT_ROUNDS = 10; // hash tootsoolah davtaltiin zereg: ih baih tusam udaan, gehdee ayulgui

const result = users.map((u, i) => ({
  id: i + 1,
  username: u.username,
  passwordHash: bcrypt.hashSync(u.password, SALT_ROUNDS),
  role: u.role,
}));

fs.writeFileSync(path.join(__dirname, '..', 'data', 'users.json'), JSON.stringify(result, null, 2) + '\n');
console.log(`data/users.json: ${result.length} хэрэглэгч үүслээ`);
