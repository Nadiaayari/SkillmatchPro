# SkillMatch Pro

SkillMatch Pro is an employee skills management and job-position matching platform built with Angular. It gives HR teams and team leads a single workspace to manage employees, define job positions with required skills, maintain a skill catalogue, and assign employees to positions with an automatic skill-match score.

## Demo

> Live demo: https://github.com/user-attachments/assets/ae6a632e-8822-40bf-a88a-aff53e249705

## Screenshots

| Section | Screenshot |
| --- | --- |
| Dashboard | _[Add screenshot]_ |
| Employees management | _[Add screenshot]_ |
| Job positions | _[Add screenshot]_ |
| Skills management | _[Add screenshot]_ |
| Assignments and skill matching | _[Add screenshot]_ |

## Features

### Dashboard and statistics
- Stat cards for total employees, active employees, job positions, assignments and average match score.
- Charts built with Chart.js: employees per department, assignments by status (doughnut), and skills by category.
- Recent assignments list with color-coded match scores.
- Skeleton loading placeholders while data loads and helpful empty states when there is nothing to show.

### Employee management (CRUD)
- Add, edit and delete employees through dialog forms.
- Assign employees to a job position and attach multiple skills.
- Active/inactive employee status.
- Deleting an employee also removes their assignments.

### Job position management (CRUD)
- Define roles with department, description and required skills.
- Deleting a position unassigns its employees rather than leaving broken references.

### Skills management (CRUD)
- Maintain a skill catalogue with category and proficiency level (Beginner, Intermediate, Advanced, Expert).
- See how many employees hold each skill.
- Deleting a skill removes it from all employees and position requirements.

### Assignment management
- Assign employees to positions with start/end dates and a status (Planned, Active, Completed).
- Match scores are recalculated automatically when an assignment is created.

### Automatic skill matching
- The match score measures how many of a position's required skills the assigned employee has, expressed as a percentage.
- Scores are color-coded: green (high fit), amber (partial fit), red (low fit).

### LocalStorage persistence
- All data changes persist in the browser, so edits survive page reloads.

### Form validation and notifications
- Required-field validation on all forms.
- Toast notifications confirm successful actions and surface errors.

### Mock data and demo reset
- Ships with realistic sample data for employees, positions, skills and assignments.
- A one-click "Reset demo data" action in the sidebar restores the original sample data.

## Technologies

| Technology | Purpose |
| --- | --- |
| Angular 21 | Application framework (standalone components, signals) |
| Angular Material & Angular CDK | UI components: sidenav, toolbar, tables, dialogs, form fields, tooltips, spinners |
| ng2-charts | Chart.js integration for Angular |
| Chart.js 4 | Chart rendering |
| RxJS | Reactive utilities |
| TypeScript | Type-safe application code |
| Angular CLI | Build tooling and dev server |

## Project Structure

```
src/
├── index.html                      # App entry HTML (fonts, Material Icons)
├── main.ts                         # Bootstrap: providers, animations, routing
├── global_styles.css               # Global theme and shared page styles
└── app/
    ├── app.component.*             # Shell: sidebar navigation, toolbar, loading, toasts
    ├── app.routes.ts               # Lazy-loaded routes for all pages
    ├── models.ts                   # Domain types (Employee, Position, Skill, Assignment, stats)
    ├── mock-data.ts                # Seed sample data and seed builder
    ├── data.service.ts             # Signal-based store: CRUD, cascading deletes,
    │                               #   match scoring, dashboard statistics, localStorage
    ├── notification.service.ts     # Toast notification state
    └── pages/
        ├── dashboard/              # Stat cards, charts, recent assignments
        ├── employees/              # Employees table + add/edit dialog
        ├── positions/              # Positions table + add/edit dialog
        ├── skills/                 # Skills table + add/edit dialog
        └── assignments/            # Assignments table + add/edit dialog
```

## Installation and Setup

Prerequisites: Node.js (v20 or later recommended) and npm.

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Start the dev server
npm start
# then open http://localhost:4200

# 3. Production build (output in dist/demo/browser)
npm run build
```

## Demo Mode

The current version runs entirely on mock data. Employees, positions, skills and assignments are seeded in memory and every change is persisted to the browser's local storage — not to a production database. This makes the app fully interactive as a demonstration without requiring a backend: add an employee or create an assignment, reload the page, and your changes are still there. Use the "Reset demo data" button in the sidebar to restore the original sample data.

## Future Improvements

- Backend integration with a REST API (for example, a Spring Boot service) to replace the in-browser mock store.
- Server-side database persistence for real multi-user scenarios.
- Authentication and role-based access control.
- Deployment pipeline for publishing the live demo.

## Author

**Nadia Ayari**
Data Science Engineering Student | AI & Software Development
