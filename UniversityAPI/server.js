// University Course Management REST API, Лаборатори №1
const express = require('express');
const studentRoutes = require('./routes/students');
const courseRoutes = require('./routes/courses');

const app = express();
const PORT = 3000;

// Request-ийн body-д ирсэн JSON-ийг уншиж req.body болгоно
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'University Course Management API' });
});

// /students болон /courses-ээр эхэлсэн хүсэлтүүдийг тус тусын router руу дамжуулна
app.use('/students', studentRoutes);
app.use('/courses', courseRoutes);

// Дээрх замуудын алинд ч тохироогүй хүсэлт → 404
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Алдаа барих middleware (4 параметртэй). Жишээ нь буруу JSON илгээвэл 400 буцаана.
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON body' });
  }
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
