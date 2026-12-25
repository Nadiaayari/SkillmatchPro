export interface Skill {
  id: number;
  name: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface Position {
  id: number;
  title: string;
  department: string;
  description: string;
  requiredSkillIds: number[];
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  positionId: number | null;
  skillIds: number[];
  active: boolean;
}

export interface Assignment {
  id: number;
  employeeId: number;
  positionId: number;
  startDate: string;
  endDate: string | null;
  status: 'Active' | 'Completed' | 'Planned';
  matchScore: number;
}

export interface DashboardStats {
  totalEmployees: number;
  activeEmployees: number;
  totalPositions: number;
  totalSkills: number;
  totalAssignments: number;
  activeAssignments: number;
  avgMatchScore: number;
  topSkillCategories: { category: string; count: number }[];
  employeesPerDepartment: { department: string; count: number }[];
  assignmentsByStatus: { status: string; count: number }[];
  recentAssignments: (Assignment & { employeeName: string; positionTitle: string })[];
}

export function fullName(e: Employee): string {
  return `${e.firstName} ${e.lastName}`.trim();
}
