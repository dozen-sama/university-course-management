// Request body-г шалгах туслах функц.
// rules жишээ: { name: { type: 'string' }, credits: { type: 'positiveInt' },
//                teacherId: { type: 'id', optional: true } }
const HttpError = require('./HttpError');

// Нэг утгыг төрөлтэй нь тааруулж шалгана
function isValid(value, rule) {
  if (rule.optional && value === null) return true; // заавал биш талбарт null зөвшөөрнө
  if (rule.type === 'string') return typeof value === 'string' && value.trim() !== '';
  // positiveInt ба id: 0-ээс их бүхэл тоо
  return Number.isInteger(value) && value > 0;
}

// partial = false: POST, PUT. Заавал талбар бүгд ирэх ёстой.
// partial = true:  PATCH. Ирсэн талбаруудыг л шалгана.
// Буцаах утга: rules-д байгаа талбаруудыг л агуулсан шинэ объект.
// Ингэснээр хэрэглэгч "id" эсвэл илүү талбар явуулсан ч хадгалагдахгүй.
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
        data[field] = null; // PUT-д ирээгүй заавал биш талбар хоосорно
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
