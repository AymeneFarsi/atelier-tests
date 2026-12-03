const request = require('supertest');
const app = require('../../src/app');
const pool = require('../../src/db');

beforeAll(async () => {
  await pool.query(`CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY, nom TEXT NOT NULL, email TEXT NOT NULL)`);
  await pool.query('TRUNCATE users RESTART IDENTITY');
});
afterAll(async () => { await pool.end(); });

describe('API /users', () => {
  test('POST /users cree un utilisateur', async () => {
    const res = await request(app).post('/users').send({ nom: 'Ali', email: 'ali@test.com' });
    expect(res.status).toBe(201);
  });
  test('GET /users/1 retourne cet utilisateur', async () => {
    const res = await request(app).get('/users/1');
    expect(res.status).toBe(200);
    expect(res.body.nom).toBe('Ali');
  });
  test('GET /users/abc retourne 400', async () => {
    const res = await request(app).get('/users/abc');
    expect(res.status).toBe(400);
  });
  test('GET /users/999 retourne 404', async () => {
    const res = await request(app).get('/users/999');
    expect(res.status).toBe(404);
  });
});
