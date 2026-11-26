const createCrudService = require('./createCrudService');
const { departmentRepository, teacherRepository, courseRepository } = require('../repositories');

const service = createCrudService({
  repository: departmentRepository,
  notFoundMessage: 'Department not found',
  rules: {
    code: { type: 'string' },
    name: { type: 'string' },
  },
});

// /departments/:id/teachers: tenhim baigaa esehiig shalgaad (baihgui bol 404) bagsh nariig shuune
service.getTeachers = (id) => {
  const department = service.getById(id);
  return teacherRepository.findAll().filter((t) => t.departmentId === department.id);
};

// /departments/:id/courses
service.getCourses = (id) => {
  const department = service.getById(id);
  return courseRepository.findAll().filter((c) => c.departmentId === department.id);
};

module.exports = service;
