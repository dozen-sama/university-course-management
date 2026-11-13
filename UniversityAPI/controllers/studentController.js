const createCrudController = require('./createCrudController');
const studentService = require('../services/studentService');

module.exports = createCrudController(studentService);
