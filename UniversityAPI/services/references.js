// Өөр resource руу заасан id үнэхээр байгаа эсэхийг шалгана.
// Жишээ нь teacher-ийн departmentId: 5 гэж ирэхэд 5-р тэнхим байхгүй бол 400.
const HttpError = require('../utils/HttpError');

function assertExists(repository, id, label) {
  // null бол "холбоосгүй" гэсэн үг тул шалгахгүй
  if (id === undefined || id === null) return;
  if (!repository.findById(id)) {
    throw new HttpError(400, `${label} with id ${id} does not exist`);
  }
}

module.exports = { assertExists };
