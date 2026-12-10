// socket.io-g http server deer holbono
function attachSocket(server, app, Server) {
  const io = new Server(server, {
    cors: { origin: process.env.CORS_ORIGIN || 'http://localhost:3001' },
  });

  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id);

    // client tuhain hicheeliin uruu (room) ruu orno
    socket.on('joinCourse', (courseId) => {
      socket.join(`course-${courseId}`);
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected:', socket.id);
    });
  });

  // controller-uudaas io-g ashiglah bolomjtoi bolgono
  app.set('io', io);
  return io;
}

module.exports = attachSocket;