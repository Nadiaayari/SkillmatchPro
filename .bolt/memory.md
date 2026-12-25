# Project memory

## Product intent & audience

- App: **SkillMatch Pro** — internal HR/talent-management tool for tracking employees, job positions, skills, and employee-to-position assignments.
- Audience: HR managers / team leads needing visibility into skill coverage and placement fit.
- Core value: automatic skill-matching — match score computed from how many of a position's required skills an employee has, shown color-coded (green/amber/red).

## Brand personality & voice

- Professional, productivity-tool tone; friendly success/error/confirmation notifications.

## Visual design & UX direction

- Angular 21 standalone app; sidebar navigation layout.
- Pages: Dashboard, Employees, Job Positions, Skills, Assignments.
- Dashboard: animated stat cards (employees, positions, assignments, avg match score), three charts (employees per department, assignments by status, skills by category), recent assignments list, skeleton loading placeholders, helpful empty states.
- CRUD via clean dialog forms; delete confirmation prompts; toast notifications in screen corner.
- All dropdowns populated from mock data (employees ↔ positions ↔ skills).
- Match score shown as color-coded progress bar.
- Responsive, accessible patterns; prefers local mock data over HTTP (HttpClient setup removed as unused).

## Decisions, constraints & rationale

- Angular 21; dependency versions must stay aligned (core/animations) — mismatched peer versions caused install failures; installs use `npm install --legacy-peer-deps`.
- Data persists in browser (localStorage-style) so edits survive reloads; sidebar has a "Reset demo data" button restoring sample data.
- Cascading deletes: removing a skill cleans it from employees/positions; removing a position unassigns employees; removing an employee drops assignments.
- App was built fresh from a bare Angular starter (no prior SkillMatch Pro code existed in workspace).
- Git unavailable in environment; version tracking relies on Bolt Version History.
- Production build verified green; runtime flows not yet manually tested.

## Open questions & assumptions

- App currently runs entirely on local mock data — no backend/API yet; whether one is planned is unknown.
- No authentication implemented; if added later, credentials must go in secure storage, never in code or memory.
- Needs a manual pass through the preview to verify all flows work as intended.