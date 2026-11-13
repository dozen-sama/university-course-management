// Resource бүрийн repository. Нэр нь data/ доторх JSON файлын нэр.
const createRepository = require('./createRepository');

module.exports = {
  studentRepository: createRepository('students'),
  courseRepository: createRepository('courses'),
  departmentRepository: createRepository('departments'),
  teacherRepository: createRepository('teachers'),
  roomRepository: createRepository('rooms'),
  userRepository: createRepository('users'),
};
