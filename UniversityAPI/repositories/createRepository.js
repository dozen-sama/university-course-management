// Repository давхарга: өгөгдлийг хаанаас, яаж хадгалахыг зөвхөн энэ давхарга мэднэ.
// Одоо массивт хадгалж байна. Лаб 3-т JSON файл руу шилжихэд зөвхөн энэ файл өөрчлөгдөнө,
// service болон controller өөрчлөгдөхгүй.

function createRepository(items) {
  // Шинэ ID = хамгийн их id + 1.
  // "length + 1" бол устгасны дараа ID давхардана: [1,2]-оос 1-ийг устгахад length+1 = 2 болно.
  function nextId() {
    return items.length === 0 ? 1 : Math.max(...items.map((item) => item.id)) + 1;
  }

  return {
    findAll() {
      return items;
    },
    findById(id) {
      return items.find((item) => item.id === id);
    },
    create(data) {
      const item = { id: nextId(), ...data };
      items.push(item);
      return item;
    },
    // PUT: объектыг бүхэлд нь солино (id-г хэвээр үлдээнэ)
    replace(id, data) {
      const index = items.findIndex((item) => item.id === id);
      items[index] = { id, ...data };
      return items[index];
    },
    // PATCH: ирсэн талбаруудыг л хуучин объект дээр нэмж бичнэ
    update(id, data) {
      const item = items.find((i) => i.id === id);
      Object.assign(item, data);
      return item;
    },
    remove(id) {
      const index = items.findIndex((item) => item.id === id);
      items.splice(index, 1);
    },
  };
}

module.exports = createRepository;
