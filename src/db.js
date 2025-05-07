async function initDB(config) {
    console.log(`Connecting to ${config.host}:${config.port}/${config.name}`);
    return { connected: true };
}
module.exports = { initDB };
