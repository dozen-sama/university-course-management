// Authorization: "Чамд энэ үйлдлийг хийх эрх байгаа юу?" гэдгийг шалгана.
// authenticateToken-ий ДАРАА ажиллана (req.user-ийг тэр бөглөдөг).
// Хэрэглээ: authorizeRoles('admin', 'teacher')
function authorizeRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Permission denied' });
    }
    next();
  };
}

module.exports = { authorizeRoles };
