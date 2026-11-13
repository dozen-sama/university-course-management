// /rooms
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/roomController');

const router = express.Router();
// Өрөө нэмэх, засах, устгах: зөвхөн admin
addCrudRoutes(router, controller, { canWrite: ['admin'], canDelete: ['admin'] });

// Relationship: өрөөнд ордог хичээлүүд
router.get('/:id/courses', controller.getCourses);

module.exports = router;
