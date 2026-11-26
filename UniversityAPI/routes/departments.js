// /departments
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/departmentController');

const router = express.Router();
// department nemeh, zasah, ustgah: zuvhun admin
addCrudRoutes(router, controller, { canWrite: ['admin'], canDelete: ['admin'] });

// relationship: tenhimiin bagsh nar, hicheeluud
router.get('/:id/teachers', controller.getTeachers);
router.get('/:id/courses', controller.getCourses);

module.exports = router;
