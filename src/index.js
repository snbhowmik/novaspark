const express = require('express');
const { loadConfig } = require('./config');
const { initDB } = require('./db');
const routes = require('./routes');
const app = express();
const PORT = process.env.PORT || 3000;

async function bootstrap() {
    const config = loadConfig();
    await initDB(config.database);
    app.use(express.json());
    app.use('/api', routes);
    app.listen(PORT, () => { console.log(`NovaSpark running on port ${PORT}`); });
}

bootstrap().catch(err => { console.error('Failed to start:', err); process.exit(1); });
