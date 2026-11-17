// Хүсэлт бүрийг терминалд бичнэ: огноо, method, URL, status, хугацаа
function logger(req, res, next) {
  const startedAt = Date.now(); // хүсэлт ирсэн мөч

  // "finish" event нь хариу (response) явсны дараа ажиллана,
  // тэр үед л statusCode тодорхой болно
  res.on('finish', () => {
    const elapsed = Date.now() - startedAt;
    console.log(
      `${new Date().toISOString()} ${req.method} ` +
        `${req.originalUrl} ${res.statusCode} ${elapsed}ms`
    );
  });

  next(); // дараагийн middleware руу дамжуулна
}

module.exports = logger;