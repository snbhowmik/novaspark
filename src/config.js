const path = require('path');
function loadConfig() {
    return {
        database: { host: process.env.DB_HOST || 'localhost', port: parseInt(process.env.DB_PORT || '5432'), name: process.env.DB_NAME || 'novaspark_dev', user: process.env.DB_USER || 'ns_admin', password: process.env.DB_PASS || '' },
        redis: { url: process.env.REDIS_URL || 'redis://localhost:6379' },
        jwt: { secret: process.env.JWT_SECRET || 'change-me-in-production', expiresIn: '24h' }
    };
}
module.exports = { loadConfig };
