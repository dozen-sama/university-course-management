const createCrudController = require('./createCrudController');
const teacherService = require('../services/teacherService');

module.exports = {
  ...createCrudController(teacherService),
  getCourses: (req, res) => res.json(teacherService.getCourses(req.params.id)),
};
