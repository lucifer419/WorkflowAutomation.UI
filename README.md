# FlowDesk – Workflow Automation UI

FlowDesk is a workflow automation platform for managing internal business processes: purchase requests, leave, attendance and company policies. This repository holds the Angular frontend, which talks to a separate ASP.NET Core Web API.

## Features

### Admin
- Dashboard
- User and department management
- Purchase request management
- Leave approvals
- Audit log
- Policy documents (upload, replace, re-index, delete)
- AI policy assistant

### Manager
- Dashboard and team view, including today's team attendance
- Purchase and leave requests (create and track)
- Leave approvals
- Attendance
- Policies and AI policy assistant
- Profile

### Employee
- Dashboard
- Purchase and leave requests (create and track)
- Attendance check-in / check-out and history
- Policies and AI policy assistant
- Profile (photo upload, password change)

## Tech Stack

- Angular 21 (standalone components)
- TypeScript, HTML, CSS
- Angular Router and HttpClient
- FormsModule (`ngModel`)
- JWT authentication
- Vitest for unit tests

## Getting Started

### Prerequisites
- Node.js and npm
- The FlowDesk ASP.NET Core Web API running at `https://localhost:7295`

### Install and run

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

The API address is set directly in the service files (`src/app/core/auth.ts` and `src/app/shared/services/`). Update it there if your backend runs elsewhere.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run watch` | Rebuild on every change (development configuration) |
| `npm test` | Run unit tests |

## Project Structure

```
src/app/
├── core/                 # Auth service, role guard, auth interceptor
├── features/
│   ├── auth/             # Login
│   ├── admin/            # Admin panel
│   ├── manager/          # Manager panel
│   ├── user/             # Employee panel
│   ├── requests/         # Purchase / Leave tabs
│   ├── request-details/  # Single request view
│   ├── leave/            # Apply, list, balance, approvals
│   ├── attendance/       # Attendance history
│   ├── policy/           # Policies and AI assistant
│   └── profile/          # User profile
└── shared/               # Components, models, pipes, API services
```

## Authentication and Roles

- After login, the JWT is stored in `localStorage` under the key `token`.
- An HTTP interceptor adds it to API requests as a `Bearer` token.
- A route guard reads the role from the token and sends each user to the right panel:

| Role | Home route |
| --- | --- |
| Admin | `/admin/dashboard` |
| Manager | `/manager/dashboard` |
| Other users | `/user/dashboard` |
