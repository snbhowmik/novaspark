const router = require('express').Router();
router.get('/health', (req, res) => { res.json({ status: 'ok', uptime: process.uptime() }); });
router.get('/sprints', (req, res) => { res.json({ sprints: [] }); });
module.exports = router;
