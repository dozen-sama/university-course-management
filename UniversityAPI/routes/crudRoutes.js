// Resource бүрт ижил 6 CRUD замыг router дээр бүртгэнэ
function addCrudRoutes(router, controller) {
  router.get('/', controller.list); // GET    /resource
  router.get('/:id', controller.getOne); // GET    /resource/:id
  router.post('/', controller.create); // POST   /resource
  router.put('/:id', controller.replace); // PUT    /resource/:id
  router.patch('/:id', controller.patch); // PATCH  /resource/:id
  router.delete('/:id', controller.remove); // DELETE /resource/:id
}

module.exports = addCrudRoutes;
