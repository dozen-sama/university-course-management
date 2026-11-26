// authentication: "chi hen be?" gedgiig shalgana
// Header: Authorization: Bearer <token>
const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  // token ireegui, esvel "Bearer " gej ehleegui
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  try {
    // jwt.verify garin usgiig JWT_SECRET-eer shalgaad hugatsaa (exp) duussan esehiig shalgana
    // amjilttai bol payload-iig butsaana: { sub, username, role, iat, exp }
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    // garin useg buruu (huurmach, uurchlugdsun) esvel hugatsaa duussan
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

module.exports = { authenticateToken };
