// Бэлэн өгөгдөл. Өгөгдлийн сан байхгүй тул массивт хадгална.
// Сервер дахин асахад өөрчлөлтүүд арилж, анхны өгөгдөл руугаа буцна.

const students = [
  { id: 1, firstName: 'Bat', lastName: 'Dorj', email: 'bat@example.com' },
  { id: 2, firstName: 'Saraa', lastName: 'Bold', email: 'saraa@example.com' },
];

const courses = [
  { id: 1, code: 'M.SW322', name: 'Web system and technology', credits: 3 },
  { id: 2, code: 'M.SW317', name: 'Computer modelling and simulations', credits: 3 },
];

module.exports = { students, courses };
