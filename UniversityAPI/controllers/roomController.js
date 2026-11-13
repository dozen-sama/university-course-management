const createCrudController = require('./createCrudController');
const roomService = require('../services/roomService');

module.exports = {
  ...createCrudController(roomService),
  getCourses: (req, res) => res.json(roomService.getCourses(req.params.id)),
};
