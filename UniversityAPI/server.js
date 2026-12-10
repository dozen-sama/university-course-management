// server-iig asaah heseg: app.js-d tohirgoo bii
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const connectDB = require('./config/db');
const attachSocket = require('./socket');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
attachSocket(server, app, Server);

// mongodb -tei holbogdsonii daraa server asaana
connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});