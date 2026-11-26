// /rooms
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/roomController');

const router = express.Router();
// uruu nemeh, zasah, ustgah: zuvhun admin
addCrudRoutes(router, controller, { canWrite: ['admin'], canDelete: ['admin'] });

// relationship: uruund ordog hicheeluud
router.get('/:id/courses', controller.getCourses);

module.exports = router;
