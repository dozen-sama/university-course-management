// data/*.json файлуудыг анхны өгөгдөл руу буцаана: npm run reset-data
// (users.json-д хүрэхгүй. Хэрэглэгчдийг npm run seed-users-ээр үүсгэнэ)
const fs = require('fs');
const path = require('path');
const seed = require('../data/seed-data');

for (const [name, items] of Object.entries(seed)) {
  const file = path.join(__dirname, '..', 'data', `${name}.json`);
  fs.writeFileSync(file, JSON.stringify(items, null, 2) + '\n');
  console.log(`data/${name}.json: ${items.length} мөр`);
}
