// /students. buh zamd token shaardlagatai
const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/authorize');
const validateStudent = require('../middleware/validateStudent');
const {
    getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent
} = require('../controllers/studentController');

const router = express.Router();

// harah, nemeh, zasah: admin, teacher. ustgah: zuvhun admin
router.get('/', authenticateToken,
    authorizeRoles('admin', 'teacher'), getAllStudents);

router.get('/:id', authenticateToken,
    authorizeRoles('admin', 'teacher'), getStudentById);

router.post('/', authenticateToken,
    authorizeRoles('admin', 'teacher'),
    validateStudent, createStudent);

router.put('/:id', authenticateToken,
    authorizeRoles('admin', 'teacher'),
    validateStudent, updateStudent);

router.delete('/:id', authenticateToken,
    authorizeRoles('admin'), deleteStudent);

module.exports = router;