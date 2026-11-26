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
    departmentId: { type: 'id' }, // bagsh zaaval neg tenhimd hariyalagdana
  },
  // POST/PUT/PATCH uyd departmentId n baigaa tenhim mun esehiig shalgana
  checkReferences(data) {
    assertExists(departmentRepository, data.departmentId, 'Department');
  },
});

// /teachers/:id/courses: ter bagshiin zaadag hicheeluud
service.getCourses = (id) => {
  const teacher = service.getById(id);
  return courseRepository.findAll().filter((c) => c.teacherId === teacher.id);
};

module.exports = service;
