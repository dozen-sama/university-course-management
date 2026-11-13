// /students
const express = require('express');
const addCrudRoutes = require('./crudRoutes');
const controller = require('../controllers/studentController');

const router = express.Router();
addCrudRoutes(router, controller);

module.exports = router;
