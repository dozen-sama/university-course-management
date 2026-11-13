// /students
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/studentController');

const router = express.Router();
// Оюутан бүртгэх, засах: admin, teacher. Устгах: зөвхөн admin
addCrudRoutes(router, controller, { canWrite: ['admin', 'teacher'], canDelete: ['admin'] });

module.exports = router;
