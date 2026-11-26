const createCrudService = require('./createCrudService');
const { studentRepository } = require('../repositories');

module.exports = createCrudService({
  repository: studentRepository,
  notFoundMessage: 'Student not found',
  rules: {
    firstName: { type: 'string' },
    lastName: { type: 'string' },
    email: { type: 'string' },
  },
  // ?search=bat: firstName deer tom jijig useg ylgahgui haina
  filter(items, { search }) {
    if (!search) return items;
    return items.filter((s) => s.firstName.toLowerCase().includes(search.toLowerCase()));
  },
});
