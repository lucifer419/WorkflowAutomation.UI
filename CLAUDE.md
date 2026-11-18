# FlowDesk – Frontend Context

## Project Overview
FlowDesk is a Workflow Automation Platform designed to help organizations manage and automate internal business processes. The frontend is built using Angular and communicates with a separate ASP.NET Core Web API backend.

The platform currently provides separate interfaces for Admins and Employees.

## Technology Stack
- Angular 21 (Standalone Components)
- TypeScript
- HTML & CSS
- Angular Router
- HttpClient
- FormsModule / ngModel
- JWT Authentication

## Application Modules

### Authentication
- Login page
- JWT-based authentication
- Token stored in localStorage under the key `token`
- HTTP interceptor attaches the token to API requests

### Admin Panel
- Admin Dashboard
- User Management
- Department Management
- Purchase Request Management

### User Panel
- User Dashboard
- Create Purchase Request
- My Requests

## Commands
- `npm start` (ng serve) – run dev server
- `npm run build` (ng build) – production build
- `npm test` (ng test) – run unit tests

## Application Structure
The frontend follows a feature-based structure under `src/app/`:

- `core/` – auth service, interceptors
- `features/admin`, `features/user`, `features/auth` – feature components
- `shared/models`, `shared/services` – shared models and API services

- Services are used for API communication.
- Interceptors handle authentication tokens.
- Feature components handle their respective screens and functionality.
- Layout components provide separate navigation and layouts for Admin and User panels.
- Angular Router manages navigation between pages.

## Backend Integration
The frontend communicates with a separate ASP.NET Core Web API backend.

Backend API base URL during local development:

`https://localhost:7295`

API calls should be handled through Angular services rather than directly inside components.

## Development Instructions
- Follow the existing project structure and coding patterns.
- Do not unnecessarily restructure or rewrite existing code.
- Reuse existing services, components and functionality wherever possible.
- Keep components, services and models organized.
- Maintain the existing UI design and styling unless a change is requested.
- Avoid introducing unnecessary libraries or dependencies.
- Implement changes incrementally.
- Before modifying existing functionality, understand how it currently works.
- Do not make unrelated changes while implementing a requested feature.
- Never remove existing code comments; they are for the developer's learning. Keep them intact when editing.
- Ask before touching files beyond those needed for the request.

## Project Goal
The goal is to build a scalable and maintainable frontend for FlowDesk that supports workflow management, employee requests, administrative operations and future workflow automation features.

## Response Behavior
- Keep responses short, clear and to the point.
- Do not provide unnecessary explanations, suggestions, summaries or extra information.
- Work only on what I explicitly ask.
- Do not automatically proceed to the next step or feature.
- Wait for my next instruction before continuing.
- Explain concepts only when I ask for an explanation.
- Avoid lengthy responses. Prefer concise answers.
- Do not make additional recommendations unless requested.