// /courses
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/courseController');
const validateCourse = require('../middleware/validateCourse');

const router = express.Router();
// Course нэмэх, засах: admin, teacher. Устгах: зөвхөн admin
addCrudRoutes(router, controller, {
    canWrite: ['admin', 'teacher'],
    canDelete: ['admin'],
    validate: validateCourse,
});

// Relationship: course-ийн багш, өрөө, тэнхим
router.get('/:id/teacher', controller.getTeacher);
router.get('/:id/room', controller.getRoom);
router.get('/:id/department', controller.getDepartment);

module.exports = router;
