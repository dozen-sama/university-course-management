const createCrudService = require('./createCrudService');
const { assertExists } = require('./references');
const { courseRepository, departmentRepository, teacherRepository, roomRepository } = require('../repositories');
const HttpError = require('../utils/HttpError');

const service = createCrudService({
  repository: courseRepository,
  notFoundMessage: 'Course not found',
  rules: {
    code: { type: 'string' },
    name: { type: 'string' },
    credits: { type: 'positiveInt' },
    // Холбоосын талбарууд: заавал биш, гэхдээ ирвэл тухайн id байх ёстой
    departmentId: { type: 'id', optional: true },
    teacherId: { type: 'id', optional: true },
    roomId: { type: 'id', optional: true },
  },
  // ?credits=3, ?code=M.SW322 (query утга текстээр ирдэг тул Number() болгоно)
  filter(items, { credits, code }) {
    let result = items;
    if (credits !== undefined) result = result.filter((c) => c.credits === Number(credits));
    if (code !== undefined) result = result.filter((c) => c.code.toLowerCase() === code.toLowerCase());
    return result;
  },
  checkReferences(data) {
    assertExists(departmentRepository, data.departmentId, 'Department');
    assertExists(teacherRepository, data.teacherId, 'Teacher');
    assertExists(roomRepository, data.roomId, 'Room');
  },
});

// Course-ийн холбоосыг дагаж тухайн объектыг олно.
// Жишээ нь /courses/1/teacher → course.teacherId → teacher
function getLinked(courseId, field, repository, notFoundMessage) {
  const course = service.getById(courseId);
  const linked = course[field] ? repository.findById(course[field]) : undefined;
  if (!linked) throw new HttpError(404, notFoundMessage);
  return linked;
}

service.getTeacher = (id) => getLinked(id, 'teacherId', teacherRepository, 'Teacher not found');
service.getRoom = (id) => getLinked(id, 'roomId', roomRepository, 'Room not found');
service.getDepartment = (id) => getLinked(id, 'departmentId', departmentRepository, 'Department not found');

module.exports = service;
