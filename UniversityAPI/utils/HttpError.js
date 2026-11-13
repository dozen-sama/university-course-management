// Status code-той алдаа. Service давхаргаас `throw new HttpError(404, '...')` гэж шидэхэд
// server.js дахь алдаа барих middleware барьж аваад тэр status-аар хариу өгнө.
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

module.exports = HttpError;
