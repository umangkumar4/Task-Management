## About this project (short)

This is a small Task Management app made with Angular. The code is simple and written in a way a junior developer would use — plain words and short comments. The app uses demo APIs and localStorage so you can try features without a backend.

Main features

- Login (demo tokens)
- Task list with search, filter, and sort
- Add / edit tasks
- Kanban board (drag and drop to change status)
- Single-task view (view and edit)
- Token refresh using a demo refresh endpoint

Quick start

1. Install dependencies:

```bash
npm install
```

2. Run the app:

```bash
npm start
```

3. Run tests:

```bash
npm test
```

Pages and routes (simple)

- `/login` — sign in. There are demo buttons to fill username and password.
- `/tasks` — list of tasks (cards). Click View to see single task.
- `/tasks/new` — add a task.
- `/tasks/edit/:id` — edit a task.
- `/tasks/view/:id` — single task page (with Edit button).
- `/board` — kanban board. Drag a card to another column to change its status.

Notes for devs (simple)

- Tasks are saved to `localStorage`. The app loads initial demo tasks from JSONPlaceholder and adds descriptions and due dates.
- `AuthService` talks to DummyJSON for login and refresh. `AuthInterceptor` adds the access token to requests and tries to refresh when a 401 happens.
- The kanban board updates the task status when you drop a card into another column; it then reloads tasks so the columns show the new status.


This README uses plain wording to be easy to read.
