function authorizeRoles(...roles) {
  return (req, res, next) => {
    // nevtreegui (authenticateToken ajillaagui) -> 401
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    // nevtersen ch role n zuvshuurugduugui -> 403
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Permission denied' });
    }
    next();
  };
}
module.exports = { authorizeRoles };