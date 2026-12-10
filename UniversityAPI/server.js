// University Course Management REST API
// davhargad: routes -> controllers -> services -> repositories -> data/*.json
require('dotenv').config({ quiet: true }); // .env failiin utguudiig process.env-d achaalna
const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const connectDB = require('./config/db');

const path = require('path');
const swaggerUI = require('swagger-ui-express');
const YAML = require('yamljs'); 

// JWT_SECRET baihgui bol token uusgej chadahgui tul serveriig asaahgui
if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set. Copy .env.example to .env and set it.');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// frontend (next.js, port 3001)-ees handahiig zuvshuurnu
// browser uur origin (port)-oos irsen huseltiig CORS header-gui bol haadag
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3001' }));

// request-iin body-d irsen json-iig unshij req.body bolgono
app.use(express.json());

// irsen huselt bolgoniig terminald bichne (middleware/logger.js)
app.use(logger);

const swaggerDocument = YAML.load(path.join(__dirname, 'swagger', 'openapi.yaml'));
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));

app.get('/', (req, res) => {
  res.json({ message: 'University Course Management API' });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/public', require('./routes/public'));

// doorh buh resource token shaardana (routes/crudRoutes.js-iig uz)
app.use('/api/students', require('./routes/students'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/departments', require('./routes/departments'));
app.use('/api/teachers', require('./routes/teachers'));
app.use('/api/rooms', require('./routes/rooms'));
app.use('/api/ai', require('./routes/ai'));

const http = require('http');
const { Server } = require('socket.io');

// deerh zamuudiin alind ch taaraagui huselt -> 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// aldaa barih middleware
app.use(errorHandler);

// socket.io: express app-iig http server-t oroono
const server = http.createServer(app);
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

// mongodb -tei holbogdsonii daraa server asaana
connectDB().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
