// Authentication: "Чи хэн бэ?" гэдгийг шалгана.
// Header: Authorization: Bearer <token>
const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  // Token огт ирээгүй, эсвэл "Bearer " гэж эхлээгүй
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  try {
    // jwt.verify гарын үсгийг JWT_SECRET-ээр шалгаж, хугацаа (exp) дууссан эсэхийг шалгана.
    // Амжилттай бол payload-ыг буцаана: { sub, username, role, iat, exp }
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    // Гарын үсэг буруу (хуурамч, өөрчлөгдсөн) эсвэл хугацаа дууссан
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

module.exports = { authenticateToken };
