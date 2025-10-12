const { generateToken, authMiddleware } = require('../src/auth');
describe('Auth', () => {
    test('generates token', () => { const t = generateToken({ id: 1, email: 'test@test.io', role: 'dev' }); expect(t.split('.')).toHaveLength(3); });
});
