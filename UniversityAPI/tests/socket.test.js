require('dotenv').config({ path: '.env.test', quiet: true });
const http = require('http');
const { Server } = require('socket.io');
const { io: Client } = require('socket.io-client');
const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../app');
const attachSocket = require('../socket');

const token = jwt.sign({ sub: 1, role: 'admin' }, process.env.JWT_SECRET);
const auth = { Authorization: `Bearer ${token}` };
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let server;
let io;
let url;

// test server-iig sul port deer tur asaana
beforeAll((done) => {
  server = http.createServer(app);
  io = attachSocket(server, app, Server);
  server.listen(0, () => {
    url = `http://localhost:${server.address().port}`;
    done();
  });
});

// client, server hoyriig zaaval haana
afterAll((done) => {
  io.close(done);
});

async function connectToRoom(courseId) {
  const socket = Client(url);
  await new Promise((resolve) => socket.on('connect', resolve));
  socket.emit('joinCourse', String(courseId));
  await wait(100); // uruund orohiig huleene
  return socket;
}

test('courseUpdated zuvhun zuv uruund ochno', async () => {
  const list = await request(server).get('/api/courses').set(auth);
  const course = list.body[0];

  const inRoom = await connectToRoom(course.id);
  const otherRoom = await connectToRoom(999);
  const received = [];
  const wrong = [];
  inRoom.on('courseUpdated', (data) => received.push(data));
  otherRoom.on('courseUpdated', (data) => wrong.push(data));

  // utgiig uurchlulguigeer hadgalna (data file hevendee uldene)
  const res = await request(server)
    .patch(`/api/courses/${course.id}`)
    .set(auth)
    .send({ name: course.name });
  await wait(200);

  inRoom.disconnect();
  otherRoom.disconnect();

  expect(res.statusCode).toBe(200);
  expect(received).toHaveLength(1);
  expect(received[0].courseId).toBe(course.id);
  expect(wrong).toHaveLength(0);
});