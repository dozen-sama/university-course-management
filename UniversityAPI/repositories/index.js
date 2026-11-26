// resource bolgonii repository. ner n data/ dotorh json failiin ner
const createRepository = require('./createRepository');

module.exports = {
  studentRepository: createRepository('students'),
  courseRepository: createRepository('courses'),
  departmentRepository: createRepository('departments'),
  teacherRepository: createRepository('teachers'),
  roomRepository: createRepository('rooms'),
  userRepository: createRepository('users'),
};
