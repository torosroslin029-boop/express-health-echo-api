const request = require('supertest');
const app = require('../src/app');

describe('Express API Tests', () => {
  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
      expect(response.body).toHaveProperty('memory');
      expect(response.body).toHaveProperty('version');
    });
  });

  describe('POST /echo', () => {
    it('should return the request body unchanged', async () => {
      const testData = {
        message: 'Hello, World!',
        number: 42,
        array: [1, 2, 3],
        nested: {
          key: 'value'
        }
      };

      const response = await request(app)
        .post('/echo')
        .send(testData)
        .expect('Content-Type', /json/)
        .expect(200);

      expect(response.body).toEqual(testData);
    });

    it('should handle empty object', async () => {
      const response = await request(app)
        .post('/echo')
        .send({})
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Request body is required');
    });

    it('should handle missing body', async () => {
      const response = await request(app)
        .post('/echo')
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Request body is required');
    });

    it('should require JSON content type', async () => {
      const response = await request(app)
        .post('/echo')
        .set('Content-Type', 'text/plain')
        .send('not json')
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Content-Type must be application/json');
    });

    it('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/echo')
        .set('Content-Type', 'application/json')
        .send('{"invalid": json}')
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Invalid JSON format');
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/nonexistent')
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body).toHaveProperty('error', 'Route not found');
      expect(response.body).toHaveProperty('availableRoutes');
    });
  });
});