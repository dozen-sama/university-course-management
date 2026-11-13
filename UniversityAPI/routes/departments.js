// /departments
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/departmentController');

const router = express.Router();
// Department нэмэх, засах, устгах: зөвхөн admin
addCrudRoutes(router, controller, { canWrite: ['admin'], canDelete: ['admin'] });

// Relationship: тэнхимийн багш нар, хичээлүүд
router.get('/:id/teachers', controller.getTeachers);
router.get('/:id/courses', controller.getCourses);

module.exports = router;
