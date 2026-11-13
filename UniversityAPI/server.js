// University Course Management REST API
// Давхаргууд: routes → controllers → services → repositories → data
const express = require('express');
const HttpError = require('./utils/HttpError');

const app = express();
const PORT = 3000;

// Request-ийн body-д ирсэн JSON-ийг уншиж req.body болгоно
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'University Course Management API' });
});

// Замын эхлэлээр нь тохирох router руу дамжуулна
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
  // Service давхаргаас шидсэн алдаа (400, 404 г.м.)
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
