// /teachers
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/teacherController');

const router = express.Router();
// Багш нэмэх, засах, устгах: зөвхөн admin
addCrudRoutes(router, controller, { canWrite: ['admin'], canDelete: ['admin'] });

// Relationship: багшийн заадаг хичээлүүд
router.get('/:id/courses', controller.getCourses);

module.exports = router;
