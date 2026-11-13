// /courses
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/courseController');

const router = express.Router();
addCrudRoutes(router, controller);

// Relationship: course-ийн багш, өрөө, тэнхим
router.get('/:id/teacher', controller.getTeacher);
router.get('/:id/room', controller.getRoom);
router.get('/:id/department', controller.getDepartment);

module.exports = router;
