# Project memory

## Product intent & audience

- App: **SkillMatch Pro** — internal HR/talent-management tool for tracking employees, job positions, skills, and employee-to-position assignments.
- Audience: HR managers / team leads needing visibility into skill coverage and placement fit.
- Core value: automatic skill-matching — match score computed from how many of a position's required skills an employee has, shown color-coded (green/amber/red).
- Owner: Nadia Ayari (Data Science Engineering student). Project is being prepared as a professional GitHub portfolio piece.

## Brand personality & voice

- Professional, productivity-tool tone; friendly success/error/confirmation notifications.

## Visual design & UX direction

- Angular 21 standalone app; sidebar navigation layout.
- Pages: Dashboard, Employees, Job Positions, Skills, Assignments.
- Dashboard: animated stat cards (employees, positions, assignments, avg match score), three charts (employees per department, assignments by status, skills by category), recent assignments list, skeleton loading placeholders, helpful empty states.
- CRUD via clean dialog forms; delete confirmation prompts; toast notifications in screen corner.
- Match score shown as color-coded progress bar.
- **Smart recommendations** (Assignments page): amber-highlighted panel with lightbulb icon above the table listing "best fit" position suggestions for assignments scoring below 80%; each row includes a "Move to best fit" button that reassigns the employee, recalculates the score, and toasts confirmation; suggestions exclude the employee's current position and disappear once scores reach ≥80%. Low-score table rows also show a hint icon.
- All dropdowns populated from mock data (employees ↔ positions ↔ skills).
- Responsive, accessible patterns; prefers local mock data over HTTP (HttpClient setup removed as unused).

## Decisions, constraints & rationale

- Angular 21; dependency versions must stay aligned (core/animations) — mismatched peer versions caused install failures; installs use `npm install --legacy-peer-deps`.
- Stack verified via package.json: Angular 21, Angular Material/CDK, ng2-charts, Chart.js 4, RxJS, TypeScript.
- Data persists in browser (localStorage-style) so edits survive reloads; sidebar has a "Reset demo data" button restoring sample data.
- Cascading deletes: removing a skill cleans it from employees/positions; removing a position unassigns employees; removing an employee drops assignments.
- Recommendation threshold fixed at 80%; best-fit algorithm scans all other positions and picks the one with max skill coverage for the employee.
- Netlify config already present in project (deployment-ready).
- Git unavailable in environment; version tracking relies on Bolt Version History. Committing to GitHub must be done by the user after connecting the integration.
- Production build verified green; runtime flows not yet manually tested.
- README.md created in root per user's exact structure (overview, demo placeholder, screenshots table, features, technologies, structure, setup, demo mode, future improvements, author section). No secrets included — none exist in codebase.
- `package.json` name is still starter default (`angular-starter`); left as-is intentionally since user asked not to modify app functionality — rename to `skillmatch-pro` offered.
- User was given repo description text and topics (`angular`, `typescript`, `angular-material`, `chartjs`, `hr-management`, `skills-matching`, `crud`, `dashboard`, `localstorage`, `portfolio-project`) to add manually in GitHub settings.
- README not yet updated with the smart-recommendations feature; addition to features section offered but not confirmed.

## Open questions & assumptions

- App runs entirely on local mock data — no backend/API yet; whether one is planned is unknown.
- No authentication implemented; if added later, credentials must go in secure storage, never in code or memory.
- Live demo URL and screenshots are placeholders awaiting deployment/capture by user.
- Needs a manual pass through the preview to verify all flows work as intended (especially the new recommendation flow).
- Whether user accepts the package.json rename to `skillmatch-pro` is unresolved.
- Whether user wants the README features section updated with "Smart recommendations" is unresolved.