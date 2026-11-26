// resource bolgond ijil 6 CRUD zamiig erhiin shalgaltai n burtgene
//   canWrite  : POST, PUT, PATCH hiij boloh role-uud
//   canDelete : DELETE hiij boloh role-uud
// GET-iig nevtersen buh hereglegch (admin, teacher, student) hiij bolno
const { authenticateToken } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/authorize');

function addCrudRoutes(router, controller, { canWrite, canDelete, validate = (req, res, next) => next() }) {
  // ene router-iin buh zamd ehleed token shalgana (daraa nemeh relationship zamuudad ch hamaarna)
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
