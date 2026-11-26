// uur resource ruu zaasan id uneheer baigaa esehiig shalgana
// jishee n teacher-iin departmentId: 5 gej irehed 5-r tenhim baihgui bol 400
const HttpError = require('../utils/HttpError');

function assertExists(repository, id, label) {
  // null bol holboosgui gesen ug tul shalgahgui
  if (id === undefined || id === null) return;
  if (!repository.findById(id)) {
    throw new HttpError(400, `${label} with id ${id} does not exist`);
  }
}

module.exports = { assertExists };
