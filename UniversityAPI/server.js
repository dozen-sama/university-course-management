// University Course Management REST API
// Давхаргууд: routes → controllers → services → repositories → data/*.json
require('dotenv').config({ quiet: true }); // .env файлын утгуудыг process.env-д ачаална
const express = require('express');
const cors = require('cors');
const HttpError = require('./utils/HttpError');

// JWT_SECRET байхгүй бол token үүсгэж чадахгүй тул серверийг асаахгүй
if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is not set. Copy .env.example to .env and set it.');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// Frontend (Next.js, port 3001)-ээс хандахыг зөвшөөрнө.
// Браузер өөр origin (порт)-оос ирсэн хүсэлтийг CORS header-гүй бол хаадаг.
app.use(cors({ origin: 'http://localhost:3001' }));

// Request-ийн body-д ирсэн JSON-ийг уншиж req.body болгоно
app.use(express.json());

// Ирсэн хүсэлт бүрийг терминалд бичнэ: "GET /public/courses 200 3ms"
// (Лаб 5–6: no-store ба revalidate-ийн ялгааг API-д хэдэн хүсэлт ирснээр харахад хэрэглэнэ)
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`);
  });
  next();
});

app.get('/', (req, res) => {
  res.json({ message: 'University Course Management API' });
});

app.use('/auth', require('./routes/auth'));
app.use('/public', require('./routes/public'));

// Доорх бүх resource token шаардана (routes/crudRoutes.js-ийг үз)
app.use('/students', require('./routes/students'));
app.use('/courses', require('./routes/courses'));
app.use('/departments', require('./routes/departments'));
app.use('/teachers', require('./routes/teachers'));
app.use('/rooms', require('./routes/rooms'));

// Дээрх замуудын алинд ч тохироогүй хүсэлт → 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Алдаа барих middleware (4 параметртэй)
app.use((err, req, res, next) => {
  // Service давхаргаас шидсэн алдаа (400, 401, 404, 409 г.м.)
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }
  // Буруу JSON илгээсэн
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON body' });
  }
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
