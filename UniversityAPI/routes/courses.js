// /courses
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/courseController');
const validateCourse = require('../middleware/validateCourse');

const router = express.Router();
// course nemeh, zasah: admin, teacher. ustgah: zuvhun admin
addCrudRoutes(router, controller, {
    canWrite: ['admin', 'teacher'],
    canDelete: ['admin'],
    validate: validateCourse,
});

// relationship: course-iin bagsh, uruu, tenhim
router.get('/:id/teacher', controller.getTeacher);
router.get('/:id/room', controller.getRoom);
router.get('/:id/department', controller.getDepartment);

module.exports = router;
