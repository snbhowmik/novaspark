function calculateVelocity(tasks) { return tasks.filter(t => t.status === 'done').reduce((s, t) => s + (t.points || 0), 0); }
module.exports = { calculateVelocity };
