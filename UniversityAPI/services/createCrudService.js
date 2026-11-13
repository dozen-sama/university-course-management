// Service давхарга: бизнесийн логик (шалгалт, 404, холбоос шалгах).
// HTTP-ийн req/res-ийг огт мэдэхгүй. Алдааг HttpError шидэж мэдэгдэнэ.
const HttpError = require('../utils/HttpError');
const validate = require('../utils/validate');

// Бүх resource-д давтагддаг CRUD логикийг нэг дор бичсэн.
//   repository      : өгөгдөлтэй ажиллах объект
//   rules           : талбаруудын шалгах дүрэм (utils/validate.js-ийг үз)
//   notFoundMessage : 404 үед буцаах мессеж, жишээ нь 'Student not found'
//   filter          : query parameter-ээр шүүх функц (заавал биш)
//   checkReferences : departmentId гэх мэт холбоос байгаа эсэхийг шалгах функц (заавал биш)
function createCrudService({ repository, rules, notFoundMessage, filter, checkReferences }) {
  function getById(id) {
    const item = repository.findById(Number(id));
    if (!item) throw new HttpError(404, notFoundMessage);
    return item;
  }

  return {
    getById,

    list(query = {}) {
      const items = repository.findAll();
      return filter ? filter(items, query) : items;
    },

    create(body) {
      const data = validate(body, rules);
      if (checkReferences) checkReferences(data);
      return repository.create(data);
    },

    replace(id, body) {
      const existing = getById(id); // эхлээд байгаа эсэхийг шалгана: байхгүй бол 404
      const data = validate(body, rules);
      if (checkReferences) checkReferences(data);
      return repository.replace(existing.id, data);
    },

    patch(id, body) {
      const existing = getById(id);
      const data = validate(body, rules, { partial: true });
      if (checkReferences) checkReferences(data);
      return repository.update(existing.id, data);
    },

    remove(id) {
      const existing = getById(id);
      repository.remove(existing.id);
    },
  };
}

module.exports = createCrudService;
