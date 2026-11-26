// service davharga: business logic (shalgalt, 404, holboos shalgah)
// http-iin req/res-iig medehgui. aldaag HttpError shidej medegdene
const HttpError = require('../utils/HttpError');
const validate = require('../utils/validate');

// buh resource-d davtagddag CRUD logic-iig neg dor bichsen
//   repository      : ugugdultei ajillah object
//   rules           : talbaruudiig shalgah durem (utils/validate.js-iig uz)
//   notFoundMessage : 404 uyd butsaah message, jishee n 'Student not found'
//   filter          : query parameter-eer shuuh function (zaaval bish)
//   checkReferences : departmentId geh met holboos baigaa esehiig shalgah function (zaaval bish)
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
      const existing = getById(id); // ehleed baigaa esehiig shalgana: baihgui bol 404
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
