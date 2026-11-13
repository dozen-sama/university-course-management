// Repository давхарга: өгөгдлийг хаанаас, яаж хадгалахыг зөвхөн энэ давхарга мэднэ.
// Лаб 3: массиваас data/<name>.json файл руу шилжсэн. Өөрчлөлт бүр файлд хадгалагдана.
// Функцуудын нэр, хэрэглээ (findAll, findById, create, ...) Лаб 2-той яг адилхан тул
// service болон controller-т ямар ч өөрчлөлт ороогүй.
const fs = require('fs');
const path = require('path');

function createRepository(name) {
  const file = path.join(__dirname, '..', 'data', `${name}.json`);

  // Файлыг уншиж массив болгоно. Файл гараар засагдсан байж болох тул хүсэлт бүрт дахин уншина.
  function load() {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  }

  // Массивыг гоё форматтай (2 space) JSON болгож файлд бичнэ
  function save(items) {
    fs.writeFileSync(file, JSON.stringify(items, null, 2) + '\n');
  }

  // Шинэ ID = хамгийн их id + 1.
  // "length + 1" бол устгасны дараа ID давхардана: [1,2]-оос 1-ийг устгахад length+1 = 2 болно.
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
    // Нэг талбараар хайх, жишээ нь findOneBy('username', 'admin')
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
    // PUT: объектыг бүхэлд нь солино (id-г хэвээр үлдээнэ)
    replace(id, data) {
      const items = load();
      const index = items.findIndex((item) => item.id === id);
      items[index] = { id, ...data };
      save(items);
      return items[index];
    },
    // PATCH: ирсэн талбаруудыг л хуучин объект дээр нэмж бичнэ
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
