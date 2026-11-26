// request body-g shalgah tuslah function
// rules jishee: { name: { type: 'string' }, credits: { type: 'positiveInt' },
//                teacherId: { type: 'id', optional: true } }
const HttpError = require('./HttpError');

// neg utgiig turultei n taaruulj shalgana
function isValid(value, rule) {
  if (rule.optional && value === null) return true; // zaaval bish talbart null zuvshuurnu
  if (rule.type === 'string') return typeof value === 'string' && value.trim() !== '';
  // positiveInt ba id: 0-ees ih buhel too
  return Number.isInteger(value) && value > 0;
}

// partial = false: POST, PUT. zaaval talbaruud bugd irne
// partial = true:  PATCH. irsen talbaruudiig l shalgana
// butsaah utga: rules-d baigaa talbaruudiig l aguulsan shine object
// tegeheer "id" esvel iluu talbar ilgeesen ch hadgalagdahgui
function validate(body, rules, { partial = false } = {}) {
  if (!body || typeof body !== 'object') {
    throw new HttpError(400, 'Request body is required');
  }
  const data = {};
  for (const [field, rule] of Object.entries(rules)) {
    const value = body[field];
    if (value === undefined) {
      if (partial) continue;
      if (rule.optional) {
        data[field] = null; // PUT-d ireegui zaaval bish talbar hoosorno
        continue;
      }
      throw new HttpError(400, `${field} is required`);
    }
    if (!isValid(value, rule)) {
      const kind = rule.type === 'string' ? 'a non-empty string' : 'a positive integer';
      throw new HttpError(400, `${field} must be ${kind}`);
    }
    data[field] = value;
  }
  if (partial && Object.keys(data).length === 0) {
    throw new HttpError(400, 'At least one field is required');
  }
  return data;
}

module.exports = validate;
