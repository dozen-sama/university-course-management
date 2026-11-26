// huselt bolgoniig terminald bichne: ognoo, method, URL, status, hugatsaa
function logger(req, res, next) {
  const startedAt = Date.now(); // huselt irsen mush

  // "finish" event n hariu yavsnii daraa ajillana,
  // ter uyd l statusCode todorhoi bolno
  res.on('finish', () => {
    const elapsed = Date.now() - startedAt;
    console.log(
      `${new Date().toISOString()} ${req.method} ` +
        `${req.originalUrl} ${res.statusCode} ${elapsed}ms`
    );
  });

  next(); // daraagiin middleware ruu damjuulna
}

module.exports = logger;