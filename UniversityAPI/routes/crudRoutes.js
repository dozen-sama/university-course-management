// Resource бүрт ижил 6 CRUD замыг эрхийн шалгалттай нь бүртгэнэ.
//   canWrite  : POST, PUT, PATCH хийж болох role-ууд
//   canDelete : DELETE хийж болох role-ууд
// GET-ийг нэвтэрсэн бүх хэрэглэгч (admin, teacher, student) хийж болно.
const { authenticateToken } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/authorize');

function addCrudRoutes(router, controller, { canWrite, canDelete, validate = (req, res, next) => next() }) {
  // Энэ router-ийн бүх замд эхлээд token шалгана (дараа нь нэмэх relationship замуудад ч хамаарна)
  router.use(authenticateToken);

  const write = authorizeRoles(...canWrite);
  const remove = authorizeRoles(...canDelete);

  router.get('/', controller.list); // GET    /resource
  router.get('/:id', controller.getOne); // GET    /resource/:id
  router.post('/', write, validate, controller.create); // POST   /resource
  router.put('/:id', write, validate, controller.replace); // PUT    /resource/:id
  router.patch('/:id', write, controller.patch); // PATCH  /resource/:id
  router.delete('/:id', remove, controller.remove); // DELETE /resource/:id
}

module.exports = addCrudRoutes;
