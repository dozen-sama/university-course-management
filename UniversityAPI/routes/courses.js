// Courses resource: /courses
const express = require('express');
const { courses } = require('../data/data');

const router = express.Router();

// Шинэ ID = хамгийн их id + 1 (students.js-ийн тайлбарыг үз)
function nextId(list) {
  return list.length === 0 ? 1 : Math.max(...list.map((item) => item.id)) + 1;
}

function isFilled(value) {
  return typeof value === 'string' && value.trim() !== '';
}

// credits нь 0-ээс их бүхэл тоо байх ёстой
function isValidCredits(value) {
  return Number.isInteger(value) && value > 0;
}

// Бүх талбар зөв эсэхийг шалгана (POST, PUT-д)
function isValidCourse(body) {
  return isFilled(body.code) && isFilled(body.name) && isValidCredits(body.credits);
}

// GET /courses, ?credits=3, ?code=M.SW322
router.get('/', (req, res) => {
  const { credits, code } = req.query;
  let result = courses;
  if (credits !== undefined) {
    // Query parameter үргэлж текстээр ирдэг тул Number() болгож харьцуулна
    result = result.filter((c) => c.credits === Number(credits));
  }
  if (code !== undefined) {
    result = result.filter((c) => c.code.toLowerCase() === code.toLowerCase());
  }
  res.status(200).json(result);
});

// GET /courses/:id
router.get('/:id', (req, res) => {
  const course = courses.find((c) => c.id === Number(req.params.id));
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.status(200).json(course);
});

// POST /courses
router.post('/', (req, res) => {
  const body = req.body || {};
  if (!isValidCourse(body)) {
    return res.status(400).json({ message: 'code, name and credits (positive integer) are required' });
  }
  const course = { id: nextId(courses), code: body.code, name: body.name, credits: body.credits };
  courses.push(course);
  res.status(201).json(course);
});

// PUT /courses/:id: бүхэлд нь солино
router.put('/:id', (req, res) => {
  const index = courses.findIndex((c) => c.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Course not found' });

  const body = req.body || {};
  if (!isValidCourse(body)) {
    return res.status(400).json({ message: 'code, name and credits (positive integer) are required' });
  }
  courses[index] = { id: courses[index].id, code: body.code, name: body.name, credits: body.credits };
  res.status(200).json(courses[index]);
});

// PATCH /courses/:id: зөвхөн ирсэн талбарыг шинэчилнэ
router.patch('/:id', (req, res) => {
  const course = courses.find((c) => c.id === Number(req.params.id));
  if (!course) return res.status(404).json({ message: 'Course not found' });

  const body = req.body || {};
  const sent = ['code', 'name', 'credits'].filter((f) => body[f] !== undefined);
  if (sent.length === 0) {
    return res.status(400).json({ message: 'At least one field is required' });
  }
  if (body.code !== undefined && !isFilled(body.code)) {
    return res.status(400).json({ message: 'code must not be empty' });
  }
  if (body.name !== undefined && !isFilled(body.name)) {
    return res.status(400).json({ message: 'name must not be empty' });
  }
  if (body.credits !== undefined && !isValidCredits(body.credits)) {
    return res.status(400).json({ message: 'credits must be a positive integer' });
  }
  sent.forEach((f) => {
    course[f] = body[f];
  });
  res.status(200).json(course);
});

// DELETE /courses/:id
router.delete('/:id', (req, res) => {
  const index = courses.findIndex((c) => c.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Course not found' });
  courses.splice(index, 1);
  res.status(204).end();
});

module.exports = router;
