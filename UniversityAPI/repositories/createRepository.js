// repository davharga: ugugdliig haanaas, yaj hadgalahiig zuvhun ene davharga medne
// lab 3: massivaas data/<name>.json fail ruu shiljsen. uurchlult bolgon failand hadgalagdana
// function-uudiin ner (findAll, findById, create, ...) lab 2-toi adilhan tul
// service bolon controller-t uurchlult oroogui
const fs = require('fs');
const path = require('path');

function createRepository(name) {
  const file = path.join(__dirname, '..', 'data', `${name}.json`);

  // failiig unshij massiv bolgono. gararaa zasagdsan baij boloh tul huselt bolgond dahin unshina
  function load() {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  }

  // massiviig 2 space-tei json bolgoj failand bichne
  function save(items) {
    fs.writeFileSync(file, JSON.stringify(items, null, 2) + '\n');
  }

  // shine id = hamgiin ih id + 1
  // "length + 1" bol ustgasnii daraa id davhardana: [1,2]-oos 1-iig ustgahad length+1 = 2 bolno
  function nextId(items) {
    return items.length === 0 ? 1 : Math.max(...items.map((item) => item.id)) + 1;
  }

  return {
    findAll() {
      return load();
    },
    findById(id) {
      return load().find((item) => item.id === id);
    },
    // neg talbaraar haih, jishee n findOneBy('username', 'admin')
    findOneBy(field, value) {
      return load().find((item) => item[field] === value);
    },
    create(data) {
      const items = load();
      const item = { id: nextId(items), ...data };
      items.push(item);
      save(items);
      return item;
    },
    // PUT: objectiig buhelden n solino (id hevteer n uldene)
    replace(id, data) {
      const items = load();
      const index = items.findIndex((item) => item.id === id);
      items[index] = { id, ...data };
      save(items);
      return items[index];
    },
    // PATCH: irsen talbaruudiig l huuchin object deer nemj bichne
    update(id, data) {
      const items = load();
      const item = items.find((i) => i.id === id);
      Object.assign(item, data);
      save(items);
      return item;
    },
    remove(id) {
      const items = load();
      save(items.filter((item) => item.id !== id));
    },
  };
}

module.exports = createRepository;
