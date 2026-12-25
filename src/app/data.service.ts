import { Injectable, computed, effect, signal } from '@angular/core';
import { Assignment, Employee, Position, Skill } from './models';
import { buildSeedData } from './mock-data';

const STORAGE_KEY = 'skillmatch-pro-data-v1';

interface StoreData {
  skills: Skill[];
  positions: Position[];
  employees: Employee[];
  assignments: Assignment[];
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly loading = signal(true);
  readonly isLoading = this.loading.asReadonly();

  private readonly skills = signal<Skill[]>([]);
  private readonly positions = signal<Position[]>([]);
  private readonly employees = signal<Employee[]>([]);
  private readonly assignments = signal<Assignment[]>([]);

  readonly skills$ = this.skills.asReadonly();
  readonly positions$ = this.positions.asReadonly();
  readonly employees$ = this.employees.asReadonly();
  readonly assignments$ = this.assignments.asReadonly();

  constructor() {
    const saved = this.loadFromStorage();
    if (saved) {
      this.skills.set(saved.skills);
      this.positions.set(saved.positions);
      this.employees.set(saved.employees);
      this.assignments.set(saved.assignments);
    } else {
      const seed = buildSeedData();
      this.skills.set(seed.skills);
      this.positions.set(seed.positions);
      this.employees.set(seed.employees);
      this.assignments.set(seed.assignments);
    }

    effect(() => {
      const data: StoreData = {
        skills: this.skills(),
        positions: this.positions(),
        employees: this.employees(),
        assignments: this.assignments(),
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {
        // storage full or unavailable; in-memory state still works
      }
    });

    // Simulated backend latency so loading states are visible, like the real API.
    setTimeout(() => this.loading.set(false), 700);
  }

  private loadFromStorage(): StoreData | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<StoreData>;
      if (!parsed.skills || !parsed.positions || !parsed.employees || !parsed.assignments) {
        return null;
      }
      return parsed as StoreData;
    } catch {
      return null;
    }
  }

  resetToMockData(): void {
    const seed = buildSeedData();
    this.skills.set(seed.skills);
    this.positions.set(seed.positions);
    this.employees.set(seed.employees);
    this.assignments.set(seed.assignments);
  }

  private nextId(items: { id: number }[]): number {
    return items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
  }

  // ===== Skills =====

  addSkill(data: Omit<Skill, 'id'>): Skill {
    const skill: Skill = { ...data, id: this.nextId(this.skills()) };
    this.skills.update((list) => [...list, skill]);
    return skill;
  }

  updateSkill(id: number, data: Omit<Skill, 'id'>): void {
    this.skills.update((list) => list.map((s) => (s.id === id ? { ...data, id } : s)));
  }

  deleteSkill(id: number): void {
    this.skills.update((list) => list.filter((s) => s.id !== id));
    this.positions.update((list) =>
      list.map((p) => ({ ...p, requiredSkillIds: p.requiredSkillIds.filter((sid) => sid !== id) })),
    );
    this.employees.update((list) =>
      list.map((e) => ({ ...e, skillIds: e.skillIds.filter((sid) => sid !== id) })),
    );
  }

  // ===== Positions =====

  addPosition(data: Omit<Position, 'id'>): Position {
    const position: Position = { ...data, id: this.nextId(this.positions()) };
    this.positions.update((list) => [...list, position]);
    return position;
  }

  updatePosition(id: number, data: Omit<Position, 'id'>): void {
    this.positions.update((list) => list.map((p) => (p.id === id ? { ...data, id } : p)));
  }

  deletePosition(id: number): void {
    this.positions.update((list) => list.filter((p) => p.id !== id));
    this.employees.update((list) =>
      list.map((e) => (e.positionId === id ? { ...e, positionId: null } : e)),
    );
  }

  // ===== Employees =====

  addEmployee(data: Omit<Employee, 'id'>): Employee {
    const employee: Employee = { ...data, id: this.nextId(this.employees()) };
    this.employees.update((list) => [...list, employee]);
    return employee;
  }

  updateEmployee(id: number, data: Omit<Employee, 'id'>): void {
    this.employees.update((list) => list.map((e) => (e.id === id ? { ...data, id } : e)));
  }

  deleteEmployee(id: number): void {
    this.employees.update((list) => list.filter((e) => e.id !== id));
    this.assignments.update((list) => list.filter((a) => a.employeeId !== id));
  }

  // ===== Assignments =====

  addAssignment(data: Omit<Assignment, 'id' | 'matchScore'>, skillIds?: number[]): Assignment {
    const matchScore = skillIds ? this.computeMatchScore(skillIds, data.positionId) : 70;
    const assignment: Assignment = { ...data, matchScore, id: this.nextId(this.assignments()) };
    this.assignments.update((list) => [...list, assignment]);
    return assignment;
  }

  updateAssignment(id: number, data: Omit<Assignment, 'id' | 'matchScore'>): void {
    this.assignments.update((list) =>
      list.map((a) => (a.id === id ? { ...a, ...data } : a)),
    );
  }

  deleteAssignment(id: number): void {
    this.assignments.update((list) => list.filter((a) => a.id !== id));
  }

  computeMatchScore(employeeSkillIds: number[], positionId: number | null): number {
    const position = this.positions().find((p) => p.id === positionId);
    if (!position || position.requiredSkillIds.length === 0) return 70;
    const covered = position.requiredSkillIds.filter((sid) => employeeSkillIds.includes(sid)).length;
    return Math.round((covered / position.requiredSkillIds.length) * 100);
  }

  recommendPosition(
    employeeSkillIds: number[],
    currentPositionId: number | null,
  ): { position: Position; score: number } | null {
    let best: { position: Position; score: number } | null = null;
    for (const position of this.positions()) {
      if (position.id === currentPositionId) continue;
      const score = this.computeMatchScore(employeeSkillIds, position.id);
      if (!best || score > best.score) {
        best = { position, score };
      }
    }
    return best;
  }

  reassignToPosition(assignmentId: number, positionId: number): void {
    const assignment = this.assignments().find((a) => a.id === assignmentId);
    if (!assignment) return;
    const employee = this.employees().find((e) => e.id === assignment.employeeId);
    const matchScore = this.computeMatchScore(employee?.skillIds ?? [], positionId);
    this.updateAssignment(assignmentId, { ...assignment, positionId });
    this.assignments.update((list) =>
      list.map((a) => (a.id === assignmentId ? { ...a, matchScore } : a)),
    );
  }

  // ===== Dashboard statistics =====

  readonly dashboardStats = computed(() => {
    const employees = this.employees();
    const positions = this.positions();
    const skills = this.skills();
    const assignments = this.assignments();

    const departments = new Map<string, number>();
    for (const emp of employees) {
      const dept = positions.find((p) => p.id === emp.positionId)?.department ?? 'Unassigned';
      departments.set(dept, (departments.get(dept) ?? 0) + 1);
    }

    const categories = new Map<string, number>();
    for (const skill of skills) {
      categories.set(skill.category, (categories.get(skill.category) ?? 0) + 1);
    }

    const statusOrder = ['Active', 'Planned', 'Completed'];
    const statusCounts = new Map<string, number>();
    for (const a of assignments) {
      statusCounts.set(a.status, (statusCounts.get(a.status) ?? 0) + 1);
    }

    const activeAssignments = assignments.filter((a) => a.status === 'Active');
    const avgMatchScore =
      assignments.length === 0
        ? 0
        : Math.round(assignments.reduce((sum, a) => sum + a.matchScore, 0) / assignments.length);

    const recentAssignments = [...assignments]
      .sort((a, b) => b.startDate.localeCompare(a.startDate))
      .slice(0, 5)
      .map((a) => ({
        ...a,
        employeeName: employees.find((e) => e.id === a.employeeId)
          ? `${employees.find((e) => e.id === a.employeeId)!.firstName} ${employees.find((e) => e.id === a.employeeId)!.lastName}`
          : 'Unknown',
        positionTitle: positions.find((p) => p.id === a.positionId)?.title ?? 'Unknown',
      }));

    return {
      totalEmployees: employees.length,
      activeEmployees: employees.filter((e) => e.active).length,
      totalPositions: positions.length,
      totalSkills: skills.length,
      totalAssignments: assignments.length,
      activeAssignments: activeAssignments.length,
      avgMatchScore,
      topSkillCategories: [...categories.entries()]
        .map(([category, count]) => ({ category, count }))
        .sort((a, b) => b.count - a.count),
      employeesPerDepartment: [...departments.entries()]
        .map(([department, count]) => ({ department, count }))
        .sort((a, b) => b.count - a.count),
      assignmentsByStatus: statusOrder.map((status) => ({
        status,
        count: statusCounts.get(status) ?? 0,
      })),
      recentAssignments,
    };
  });
}
