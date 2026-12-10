const createCrudController = require('./createCrudController');
const courseService = require('../services/courseService');

// hicheel uurchlugdsunii daraa tuhain uruund medegdel ilgeene
function notify(req, course) {
  req.app.get('io').to(`course-${course.id}`).emit('courseUpdated', {
    courseId: course.id,
    title: course.name,
    message: 'Хичээлийн мэдээлэл шинэчлэгдлээ',
  });
}

module.exports = {
  ...createCrudController(courseService),
  replace: (req, res) => {
    const course = courseService.replace(req.params.id, req.body);
    notify(req, course);
    res.status(200).json(course);
  },
  patch: (req, res) => {
    const course = courseService.patch(req.params.id, req.body);
    notify(req, course);
    res.status(200).json(course);
  },
  getTeacher: (req, res) => res.json(courseService.getTeacher(req.params.id)),
  getRoom: (req, res) => res.json(courseService.getRoom(req.params.id)),
  getDepartment: (req, res) => res.json(courseService.getDepartment(req.params.id)),
};