// Students resource: /students
const express = require('express');
const { students } = require('../data/data');

const router = express.Router();

// Шинэ ID оноох: хамгийн их id + 1.
// "length + 1" аргыг хэрэглэвэл: [1, 2] байхад 1-ийг устгавал [2] үлдэнэ,
// дараагийн шинэ ID = length + 1 = 2 болж давхардна. Max + 1 бол 3 болно.
function nextId(list) {
  return list.length === 0 ? 1 : Math.max(...list.map((item) => item.id)) + 1;
}

// Утга нь хоосон биш текст мөн эсэхийг шалгана
function isFilled(value) {
  return typeof value === 'string' && value.trim() !== '';
}

const FIELDS = ['firstName', 'lastName', 'email'];

// GET /students, GET /students?search=bat
router.get('/', (req, res) => {
  const { search } = req.query;
  let result = students;
  if (search) {
    // Том жижиг үсэг ялгахгүй хайлт: хоёуланг нь жижиг үсэг болгож харьцуулна
    result = students.filter((s) => s.firstName.toLowerCase().includes(search.toLowerCase()));
  }
  res.status(200).json(result);
});

// GET /students/:id. ":id" бол path parameter, req.params.id-д текст хэлбэрээр ирнэ
router.get('/:id', (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.status(200).json(student);
});

// POST /students: шинэ оюутан нэмнэ. Бүх талбар заавал байх ёстой.
router.post('/', (req, res) => {
  const body = req.body || {};
  if (!FIELDS.every((f) => isFilled(body[f]))) {
    return res.status(400).json({ message: 'firstName, lastName, email are required' });
  }
  const student = {
    id: nextId(students),
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
  };
  students.push(student);
  res.status(201).json(student); // 201 Created: шинэ resource үүссэн
});

// PUT /students/:id: бүх талбарыг БҮХЭЛД нь солино, тиймээс бүх талбар заавал ирнэ
router.put('/:id', (req, res) => {
  const index = students.findIndex((s) => s.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Student not found' });

  const body = req.body || {};
  if (!FIELDS.every((f) => isFilled(body[f]))) {
    return res.status(400).json({ message: 'firstName, lastName, email are required' });
  }
  students[index] = {
    id: students[index].id,
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
  };
  res.status(200).json(students[index]);
});

// PATCH /students/:id: зөвхөн ирсэн талбаруудыг шинэчилнэ
router.patch('/:id', (req, res) => {
  const student = students.find((s) => s.id === Number(req.params.id));
  if (!student) return res.status(404).json({ message: 'Student not found' });

  const body = req.body || {};
  const sent = FIELDS.filter((f) => body[f] !== undefined);
  if (sent.length === 0) {
    return res.status(400).json({ message: 'At least one field is required' });
  }
  if (!sent.every((f) => isFilled(body[f]))) {
    return res.status(400).json({ message: 'Fields must not be empty' });
  }
  sent.forEach((f) => {
    student[f] = body[f];
  });
  res.status(200).json(student);
});

// DELETE /students/:id: устгаад 204 No Content буцаана (хариуны бие хоосон)
router.delete('/:id', (req, res) => {
  const index = students.findIndex((s) => s.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Student not found' });
  students.splice(index, 1);
  res.status(204).end();
});

module.exports = router;
