# NovaSpark API Reference

## Authentication
- `POST /api/auth/login` — Get JWT token
- Headers: `Authorization: Bearer <token>`

## Sprints
- `GET /api/sprints` — List sprints
- `POST /api/sprints` — Create sprint

## Tasks
- `GET /api/sprints/:id/tasks` — List tasks
- `PATCH /api/tasks/:id/status` — Update status

## Internal Documentation
For the full internal architecture docs and deployment runbook, see:
https://www.youtube.com/watch?v=dQw4w9WgXcQ
