// Controller давхарга: HTTP request-ийг хүлээж аваад service-ийг дуудаж, хариуг status code-той нь буцаана.
// Service алдаа шидвэл (404, 400) Express 5 түүнийг автоматаар алдаа барих middleware руу дамжуулна.

function createCrudController(service) {
  return {
    list: (req, res) => res.status(200).json(service.list(req.query)),
    getOne: (req, res) => res.status(200).json(service.getById(req.params.id)),
    create: (req, res) => res.status(201).json(service.create(req.body)),
    replace: (req, res) => res.status(200).json(service.replace(req.params.id, req.body)),
    patch: (req, res) => res.status(200).json(service.patch(req.params.id, req.body)),
    remove: (req, res) => {
      service.remove(req.params.id);
      res.status(204).end();
    },
  };
}

module.exports = createCrudController;
