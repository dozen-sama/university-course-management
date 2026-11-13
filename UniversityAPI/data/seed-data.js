// Анхны (бэлэн) өгөгдөл. `npm run reset-data` ажиллуулахад эндээс data/*.json файлуудыг дахин үүсгэнэ.
// Хэрэглэгчид (users.json) нь scripts/seed-users.js-ээр тусдаа үүснэ.

const students = [
  { id: 1, firstName: 'Bat', lastName: 'Dorj', email: 'bat@example.com' },
  { id: 2, firstName: 'Saraa', lastName: 'Bold', email: 'saraa@example.com' },
];

// course бүр аль тэнхимийнх, аль багш заадаг, аль өрөөнд ордогийг id-аар заана
const courses = [
  { id: 1, code: 'M.SW322', name: 'Web system and technology', credits: 3, departmentId: 1, teacherId: 1, roomId: 1 },
  { id: 2, code: 'M.SW317', name: 'Computer modelling and simulations', credits: 3, departmentId: 1, teacherId: 2, roomId: 3 },
];

const departments = [
  { id: 1, code: 'IT', name: 'Informatics' },
  { id: 2, code: 'MA', name: 'Mathematics' },
];

const teachers = [
  { id: 1, firstName: 'Ulambayar', lastName: 'Turtogtokh', email: 'ulambayar@msue.edu.mn', departmentId: 1 },
  { id: 2, firstName: 'Urtnasan', lastName: 'Gantogtokh', email: 'urtnasan@msue.edu.mn', departmentId: 1 },
];

const rooms = [
  { id: 1, code: '2201', building: '2', capacity: 35 },
  { id: 2, code: '2202', building: '2', capacity: 35 },
  { id: 3, code: '12601', building: '12', capacity: 50 },
];

module.exports = { students, courses, departments, teachers, rooms };
