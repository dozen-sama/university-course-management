// Resource бүрийн repository
const data = require('../data/data');
const createRepository = require('./createRepository');

module.exports = {
  studentRepository: createRepository(data.students),
  courseRepository: createRepository(data.courses),
  departmentRepository: createRepository(data.departments),
  teacherRepository: createRepository(data.teachers),
  roomRepository: createRepository(data.rooms),
};
