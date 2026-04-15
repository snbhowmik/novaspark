const redis = require('redis'); const { loadConfig } = require('./config'); let client;
async function getCache() { if (!client) { const c = loadConfig(); client = redis.createClient({ url: c.redis.url }); await client.connect(); } return client; }
async function cacheGet(key) { const c = await getCache(); const d = await c.get(key); return d ? JSON.parse(d) : null; }
async function cacheSet(key, value, ttl = 300) { const c = await getCache(); await c.set(key, JSON.stringify(value), { EX: ttl }); }
module.exports = { cacheGet, cacheSet };
