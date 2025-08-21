class Task {
    constructor(data) { this.id = data.id; this.title = data.title; this.points = data.points || 0; this.status = data.status || 'todo'; }
    static async findBySprint(db, sprintId) { return (await db.query('SELECT * FROM tasks WHERE sprint_id = $1', [sprintId])).rows.map(r => new Task(r)); }
}
module.exports = Task;
