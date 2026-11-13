// /rooms
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/roomController');

const router = express.Router();
addCrudRoutes(router, controller);

// Relationship: өрөөнд ордог хичээлүүд
router.get('/:id/courses', controller.getCourses);

module.exports = router;
