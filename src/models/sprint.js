class Sprint {
    constructor(data) { this.id = data.id; this.name = data.name; this.status = data.status || 'planning'; this.velocity = data.velocity || 0; }
    static async findAll(db) { return (await db.query('SELECT * FROM sprints ORDER BY start_date DESC')).rows.map(r => new Sprint(r)); }
}
module.exports = Sprint;
