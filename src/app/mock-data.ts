import { Assignment, Employee, Position, Skill } from './models';

export const MOCK_SKILLS: Skill[] = [
  { id: 1, name: 'Java', category: 'Programming', level: 'Expert' },
  { id: 2, name: 'Spring Boot', category: 'Backend', level: 'Advanced' },
  { id: 3, name: 'Angular', category: 'Frontend', level: 'Advanced' },
  { id: 4, name: 'TypeScript', category: 'Programming', level: 'Advanced' },
  { id: 5, name: 'SQL', category: 'Data', level: 'Intermediate' },
  { id: 6, name: 'PostgreSQL', category: 'Data', level: 'Intermediate' },
  { id: 7, name: 'Docker', category: 'DevOps', level: 'Intermediate' },
  { id: 8, name: 'Kubernetes', category: 'DevOps', level: 'Beginner' },
  { id: 9, name: 'React', category: 'Frontend', level: 'Intermediate' },
  { id: 10, name: 'Project Management', category: 'Management', level: 'Advanced' },
  { id: 11, name: 'Scrum', category: 'Management', level: 'Intermediate' },
  { id: 12, name: 'Python', category: 'Programming', level: 'Intermediate' },
];

export const MOCK_POSITIONS: Position[] = [
  {
    id: 1,
    title: 'Senior Backend Developer',
    department: 'Engineering',
    description: 'Builds and maintains core backend services in Java and Spring Boot.',
    requiredSkillIds: [1, 2, 5],
  },
  {
    id: 2,
    title: 'Frontend Developer',
    department: 'Engineering',
    description: 'Crafts responsive user interfaces with Angular and TypeScript.',
    requiredSkillIds: [3, 4],
  },
  {
    id: 3,
    title: 'DevOps Engineer',
    department: 'Operations',
    description: 'Automates deployment pipelines and manages container infrastructure.',
    requiredSkillIds: [7, 8],
  },
  {
    id: 4,
    title: 'Data Analyst',
    department: 'Analytics',
    description: 'Turns business data into insights with SQL and reporting tools.',
    requiredSkillIds: [5, 6, 12],
  },
  {
    id: 5,
    title: 'Project Manager',
    department: 'Delivery',
    description: 'Coordinates delivery teams and manages project timelines.',
    requiredSkillIds: [10, 11],
  },
];

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 1,
    firstName: 'Ana',
    lastName: 'Garcia',
    email: 'ana.garcia@skillmatch.io',
    positionId: 1,
    skillIds: [1, 2, 5, 6],
    active: true,
  },
  {
    id: 2,
    firstName: 'Liam',
    lastName: 'O\'Brien',
    email: 'liam.obrien@skillmatch.io',
    positionId: 2,
    skillIds: [3, 4, 9],
    active: true,
  },
  {
    id: 3,
    firstName: 'Sofia',
    lastName: 'Rossi',
    email: 'sofia.rossi@skillmatch.io',
    positionId: 3,
    skillIds: [7, 8],
    active: true,
  },
  {
    id: 4,
    firstName: 'Noah',
    lastName: 'Smith',
    email: 'noah.smith@skillmatch.io',
    positionId: 4,
    skillIds: [5, 6, 12],
    active: true,
  },
  {
    id: 5,
    firstName: 'Maya',
    lastName: 'Patel',
    email: 'maya.patel@skillmatch.io',
    positionId: 5,
    skillIds: [10, 11],
    active: false,
  },
  {
    id: 6,
    firstName: 'Elena',
    lastName: 'Novak',
    email: 'elena.novak@skillmatch.io',
    positionId: null,
    skillIds: [3, 12],
    active: true,
  },
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  {
    id: 1,
    employeeId: 1,
    positionId: 1,
    startDate: '2025-09-01',
    endDate: null,
    status: 'Active',
    matchScore: 92,
  },
  {
    id: 2,
    employeeId: 2,
    positionId: 2,
    startDate: '2025-10-15',
    endDate: null,
    status: 'Active',
    matchScore: 100,
  },
  {
    id: 3,
    employeeId: 3,
    positionId: 3,
    startDate: '2025-06-01',
    endDate: '2025-12-31',
    status: 'Completed',
    matchScore: 75,
  },
  {
    id: 4,
    employeeId: 4,
    positionId: 4,
    startDate: '2026-01-05',
    endDate: null,
    status: 'Planned',
    matchScore: 88,
  },
];

export interface SkillMatchProSeed {
  skills: Skill[];
  positions: Position[];
  employees: Employee[];
  assignments: Assignment[];
}

export function buildSeedData(): SkillMatchProSeed {
  return {
    skills: MOCK_SKILLS.map((s) => ({ ...s })),
    positions: MOCK_POSITIONS.map((p) => ({ ...p, requiredSkillIds: [...p.requiredSkillIds] })),
    employees: MOCK_EMPLOYEES.map((e) => ({ ...e, skillIds: [...e.skillIds] })),
    assignments: MOCK_ASSIGNMENTS.map((a) => ({ ...a })),
  };
}
