const createCrudController = require('./createCrudController');
const courseService = require('../services/courseService');

module.exports = {
  ...createCrudController(courseService),
  getTeacher: (req, res) => res.json(courseService.getTeacher(req.params.id)),
  getRoom: (req, res) => res.json(courseService.getRoom(req.params.id)),
  getDepartment: (req, res) => res.json(courseService.getDepartment(req.params.id)),
};
