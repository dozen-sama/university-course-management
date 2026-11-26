// /teachers
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/teacherController');

const router = express.Router();
// bagsh nemeh, zasah, ustgah: zuvhun admin
addCrudRoutes(router, controller, { canWrite: ['admin'], canDelete: ['admin'] });

// relationship: bagshiin zaadag hicheeluud
router.get('/:id/courses', controller.getCourses);

module.exports = router;
