// /public: nevtreltgui, zuvhun unshih bolomjtoi endpoint-uud
// next.js-iin SSR/SSG huudas server deer ajilladag tul hereglegchiin token (localStorage) baihgui
// tiimees /courses-iig hamgaalaltai uldeegeed, niitend haruulah ugugdliig end tusad n gargasan
const express = require('express');
const courseService = require('../services/courseService');
const departmentService = require('../services/departmentService');

const router = express.Router();

router.get('/courses', (req, res) => res.json(courseService.list(req.query)));
router.get('/departments', (req, res) => res.json(departmentService.list(req.query)));

module.exports = router;
