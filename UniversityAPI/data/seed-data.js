// anhnii ugugdul. `npm run reset-data` hiihed endees data/*.json failuudiig dahin uusgene
// users.json n scripts/seed-users.js-eer tusdaa uusne

const students = [
  { id: 1, firstName: 'Bat', lastName: 'Dorj', email: 'bat@example.com' },
  { id: 2, firstName: 'Saraa', lastName: 'Bold', email: 'saraa@example.com' },
];

// course bolgon ali tenhimiin, ali bagsh zaadag, ali uruund ordogiig id-aar zaana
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
