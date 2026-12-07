const request = require('supertest');
const app = require('./server');


describe('Task API Tests', () => {

    // Test 1: POST
    test('should create a new task', async () => {
        const res = await request(app)
            .post('/api/tasks')
            .send({ title: 'Learn Jest' });

        expect(res.statusCode).toBe(201);
        expect(res.body.title).toBe('Learn Jest');
    });

    // Test 2: GET
    test('should retrieve task with ID 1', async () => {
        const res = await request(app)
            .get('/api/tasks/1');

        expect(res.statusCode).toBe(200);
    });

    // Test 3: Error handling
    test('should return 500 for a missing task', async () => {
        const res = await request(app)
            .get('/api/tasks/99');

        expect(res.statusCode).toBe(500);
    });

});