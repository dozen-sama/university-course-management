// controller davharga: http request-iig huleej avaad service-iig duudaj, hariug status code-toi n butsaana
// service aldaa shidvel (404, 400) express 5 tuuniig avtomataar aldaa barih middleware ruu damjuulna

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
