// University Course Management REST API
// Давхаргууд: routes → controllers → services → repositories → data/*.json
require('dotenv').config({ quiet: true }); // .env файлын утгуудыг process.env-д ачаална
const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const path = require('path');
const swaggerUI = require('swagger-ui-express');
const YAML = require('yamljs'); 

// JWT_SECRET байхгүй бол token үүсгэж чадахгүй тул серверийг асаахгүй
if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set. Copy .env.example to .env and set it.');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// Frontend (Next.js, port 3001)-ээс хандахыг зөвшөөрнө.
// Браузер өөр origin (порт)-оос ирсэн хүсэлтийг CORS header-гүй бол хаадаг.
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:3001' }));

// Request-ийн body-д ирсэн JSON-ийг уншиж req.body болгоно
app.use(express.json());

// Ирсэн хүсэлт бүрийг терминалд бичнэ: (middleware/logger.js)
app.use(logger);

const swaggerDocument = YAML.load(path.join(__dirname, 'swagger', 'openapi.yaml'));
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));

app.get('/', (req, res) => {
  res.json({ message: 'University Course Management API' });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/public', require('./routes/public'));

// Доорх бүх resource token шаардана (routes/crudRoutes.js-ийг үз)
app.use('/api/students', require('./routes/students'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/departments', require('./routes/departments'));
app.use('/api/teachers', require('./routes/teachers'));
app.use('/api/rooms', require('./routes/rooms'));

// Дээрх замуудын алинд ч тохироогүй хүсэлт → 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Алдаа барих middleware
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
