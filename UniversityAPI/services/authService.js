// Бүртгэл, нэвтрэлтийн логик
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const HttpError = require('../utils/HttpError');
const validate = require('../utils/validate');
const { userRepository } = require('../repositories');

const SALT_ROUNDS = 10;

// Хариунд нууц үгийн hash-ийг хэзээ ч буцаахгүй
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
    throw new HttpError(409, 'Username already exists'); // 409 Conflict: давхардсан
  }

  const user = userRepository.create({
    username: data.username,
    passwordHash: await bcrypt.hash(data.password, SALT_ROUNDS),
    // Role-ийг request-ээс АВАХГҮЙ. Эс бөгөөс хэн ч {"role":"admin"} гэж илгээгээд админ болно.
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
  // bcrypt.compare: ирсэн нууц үгийг hash хийж, хадгалсан hash-тай харьцуулна
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) {
    // Хэрэглэгч олдоогүй, нууц үг буруу хоёрт ижил мессеж өгнө.
    // Ингэснээр аль username бүртгэлтэй байгааг гаднаас таах боломжгүй.
    throw new HttpError(401, 'Invalid username or password');
  }

  // JWT payload: sub (subject = хэрэглэгчийн id, текстээр), username, role
  const payload = { sub: String(user.id), username: user.username, role: user.role };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });
  return { token, user: toPublicUser(user) };
}

// Token-оос (req.user.sub) хэрэглэгчийг олно
function me(sub) {
  const user = userRepository.findById(Number(sub));
  if (!user) throw new HttpError(404, 'User not found');
  return toPublicUser(user);
}

module.exports = { register, login, me };
