const createCrudService = require('./createCrudService');
const { assertExists } = require('./references');
const { teacherRepository, departmentRepository, courseRepository } = require('../repositories');

const service = createCrudService({
  repository: teacherRepository,
  notFoundMessage: 'Teacher not found',
  rules: {
    firstName: { type: 'string' },
    lastName: { type: 'string' },
    email: { type: 'string' },
    departmentId: { type: 'id' }, // багш заавал нэг тэнхимд харьяалагдана
  },
  // POST/PUT/PATCH үед departmentId нь байгаа тэнхим мөн эсэхийг шалгана
  checkReferences(data) {
    assertExists(departmentRepository, data.departmentId, 'Department');
  },
});

// /teachers/:id/courses: тухайн багшийн заадаг хичээлүүд
service.getCourses = (id) => {
  const teacher = service.getById(id);
  return courseRepository.findAll().filter((c) => c.teacherId === teacher.id);
};

module.exports = service;
