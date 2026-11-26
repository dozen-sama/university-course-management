// data/*.json failuudiig anhnii ugugdul ruu butsaana: npm run reset-data
// (users.json-d hurehgui. hereglegchdiig npm run seed-users-eer uusgene)
const fs = require('fs');
const path = require('path');
const seed = require('../data/seed-data');

for (const [name, items] of Object.entries(seed)) {
  const file = path.join(__dirname, '..', 'data', `${name}.json`);
  fs.writeFileSync(file, JSON.stringify(items, null, 2) + '\n');
  console.log(`data/${name}.json: ${items.length} мөр`);
}
