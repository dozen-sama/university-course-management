// /public: нэвтрэлтгүй, зөвхөн унших боломжтой endpoint-ууд.
// Next.js-ийн SSR/SSG хуудас серверт ажилладаг тул хэрэглэгчийн token (localStorage) байхгүй.
// Тиймээс /courses-ийг хамгаалалттай үлдээж, нийтэд харуулах өгөгдлийг энд тусад нь гаргасан.
const express = require('express');
const courseService = require('../services/courseService');
const departmentService = require('../services/departmentService');

const router = express.Router();

router.get('/courses', (req, res) => res.json(courseService.list(req.query)));
router.get('/departments', (req, res) => res.json(departmentService.list(req.query)));

module.exports = router;
