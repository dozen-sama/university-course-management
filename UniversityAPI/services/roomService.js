const createCrudService = require('./createCrudService');
const { roomRepository, courseRepository } = require('../repositories');

const service = createCrudService({
  repository: roomRepository,
  notFoundMessage: 'Room not found',
  rules: {
    code: { type: 'string' },
    building: { type: 'string' },
    capacity: { type: 'positiveInt' },
  },
  // ?building=2, ?minCapacity=40
  filter(items, { building, minCapacity }) {
    let result = items;
    if (building !== undefined) result = result.filter((r) => r.building === String(building));
    if (minCapacity !== undefined) result = result.filter((r) => r.capacity >= Number(minCapacity));
    return result;
  },
});

// /rooms/:id/courses: тухайн өрөөнд ордог хичээлүүд
service.getCourses = (id) => {
  const room = service.getById(id);
  return courseRepository.findAll().filter((c) => c.roomId === room.id);
};

module.exports = service;
