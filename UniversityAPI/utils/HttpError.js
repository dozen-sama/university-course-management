// status code-toi aldaa. service-ees `throw new HttpError(404, '...')` gej shidehed
// server.js dahi aldaa barih middleware barij avaad ter status-aar hariu ugnu
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

module.exports = HttpError;
