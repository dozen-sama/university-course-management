// /teachers
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/teacherController');

const router = express.Router();
addCrudRoutes(router, controller);

// Relationship: багшийн заадаг хичээлүүд
router.get('/:id/courses', controller.getCourses);

module.exports = router;
