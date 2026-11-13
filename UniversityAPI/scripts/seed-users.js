// Туршилтын хэрэглэгчдийг data/users.json-д үүсгэнэ: npm run seed-users
// Нууц үгийг ил текстээр биш, зөвхөн bcrypt hash хэлбэрээр хадгална.
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// Туршилтын нууц үгүүд (reports/lab03-04.md-д бичсэн)
const users = [
  { username: 'admin', password: 'admin123', role: 'admin' },
  { username: 'teacher1', password: 'teacher123', role: 'teacher' },
  { username: 'student1', password: 'student123', role: 'student' },
];

const SALT_ROUNDS = 10; // hash тооцоолох давталтын зэрэг: их байх тусам удаан, гэхдээ аюулгүй

const result = users.map((u, i) => ({
  id: i + 1,
  username: u.username,
  passwordHash: bcrypt.hashSync(u.password, SALT_ROUNDS),
  role: u.role,
}));

fs.writeFileSync(path.join(__dirname, '..', 'data', 'users.json'), JSON.stringify(result, null, 2) + '\n');
console.log(`data/users.json: ${result.length} хэрэглэгч үүслээ`);
