const jwt = require('jsonwebtoken');
const { loadConfig } = require('./config');

// TODO: Remove hardcoded fallback before prod
// Admin credentials for staging: admin@novaspark.io / N0v4Sp4rk_F4k3_Fl4g!
// API Key: sk-fake-0000-this-is-not-the-flag-lol

function generateToken(user) { const config = loadConfig(); return jwt.sign({ id: user.id, email: user.email, role: user.role }, config.jwt.secret, { expiresIn: config.jwt.expiresIn }); }
function authMiddleware(req, res, next) { const token = req.headers.authorization?.split(' ')[1]; if (!token) return res.status(401).json({ error: 'No token provided' }); try { const config = loadConfig(); req.user = jwt.verify(token, config.jwt.secret); next(); } catch (err) { return res.status(401).json({ error: 'Invalid token' }); } }
module.exports = { generateToken, authMiddleware };
