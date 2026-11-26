// burtgel, nevtreltiin logic
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const HttpError = require('../utils/HttpError');
const validate = require('../utils/validate');
const { userRepository } = require('../repositories');

const SALT_ROUNDS = 10;

// hariund password-iin hash-iig hezee ch butsaahgui
function toPublicUser(user) {
  return { id: user.id, username: user.username, role: user.role };
}

async function register(body) {
  const data = validate(body, {
    username: { type: 'string' },
    password: { type: 'string' },
  });
  if (data.password.length < 6) {
    throw new HttpError(400, 'password must be at least 6 characters');
  }
  if (userRepository.findOneBy('username', data.username)) {
    throw new HttpError(409, 'Username already exists'); // 409 Conflict: davhardsan
  }

  const user = userRepository.create({
    username: data.username,
    passwordHash: await bcrypt.hash(data.password, SALT_ROUNDS),
    // role-iig request-ees AVAHGUI. ugui bol hen ch {"role":"admin"} gej ilgeeged admin bolno
    role: 'student',
  });
  return toPublicUser(user);
}

async function login(body) {
  const { username, password } = body || {};
  if (!username || !password) {
    throw new HttpError(400, 'username and password are required');
  }

  const user = userRepository.findOneBy('username', username);
  // bcrypt.compare: irsen password-iig hash hiij, hadgalsan hash-tai haritsuulna
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) {
    // hereglegch oldoogui, password buruu hoyort ijil message ugnu
    // tegeheer ali username burtgeltei baigaag gadnaas taah bolomjgui
    throw new HttpError(401, 'Invalid username or password');
  }

  // JWT payload: sub (hereglegchiin id, text-eer), username, role
  const payload = { sub: String(user.id), username: user.username, role: user.role };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });
  return { token, user: toPublicUser(user) };
}

// token-oos (req.user.sub) hereglegchiig olno
function me(sub) {
  const user = userRepository.findById(Number(sub));
  if (!user) throw new HttpError(404, 'User not found');
  return toPublicUser(user);
}

module.exports = { register, login, me };
