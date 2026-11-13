const createCrudController = require('./createCrudController');
const departmentService = require('../services/departmentService');

module.exports = {
  ...createCrudController(departmentService),
  getTeachers: (req, res) => res.json(departmentService.getTeachers(req.params.id)),
  getCourses: (req, res) => res.json(departmentService.getCourses(req.params.id)),
};
