require('dotenv').config({ path: '.env.test', quiet: true });
const request = require('supertest');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const app = require('../app');
const Student = require('../models/Student');

const token = jwt.sign({ sub: 1, role: 'admin' }, process.env.JWT_SECRET);
const auth = { Authorization: `Bearer ${token}` };
const bat = { code: 'T001', firstName: 'Bat', lastName: 'Test', email: 'bat@test.mn' };

beforeAll(async () => {
    // jest dotor mongodb driver 'os' module-iig uuruu achaalj chaddaggui tul garaas ugnu
  await mongoose.connect(process.env.MONGODB_URI, { runtimeAdapters: { os: require('os') } });
  // hamgaalalt: test database bish bol ustgah uildel hiihgui
  if (!mongoose.connection.name.endsWith('_test')) {
    throw new Error('Test database bish baina!');
  }
  await Student.init(); // unique index uusehiig huleene
});

beforeEach(async () => {
  await Student.deleteMany({});
});

afterAll(async () => {
  await Student.deleteMany({});
  await mongoose.disconnect();
});

describe('API integration', () => {
  test('token-gui bol 401', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.statusCode).toBe(401);
  });

  test('hicheeliin jagsaalt butsaana', async () => {
    const res = await request(app).get('/api/courses').set(auth);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('oyutan nemehed database-d hadgalagdana', async () => {
    const res = await request(app).post('/api/students').set(auth).send(bat);
    expect(res.statusCode).toBe(201);
    expect(await Student.countDocuments()).toBe(1);
  });

  test('buruu ugugdul 400', async () => {
    const res = await request(app).post('/api/students').set(auth).send({ code: 'T002' });
    expect(res.statusCode).toBe(400);
  });

  test('zereg 10 huselt irehed davhardahgui', async () => {
    const requests = Array.from({ length: 10 }, () =>
      request(app).post('/api/students').set(auth).send(bat));
    const responses = await Promise.all(requests);

    const created = responses.filter((r) => r.statusCode === 201);
    expect(created.length).toBe(1);
    expect(await Student.countDocuments()).toBe(1);
  });
});