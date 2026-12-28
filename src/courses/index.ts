// Mọi thư mục môn có index.ts đều tự được nạp. Không cần đăng ký ở đâu khác.
import type { Course, Question } from '../types';
import { ROADMAP } from '../roadmap';

const found = import.meta.glob<{ default: Course }>('./*/index.ts', { eager: true });
const byId = new Map(Object.values(found).map((x) => [x.default.id, x.default]));
/** Các môn đã mở, theo thứ tự lộ trình. */
export const COURSES: Course[] = ROADMAP.flatMap((s) => s.courses).map((c) => byId.get(c.id)).filter((c): c is Course => !!c);
export const courseById = (id: string) => byId.get(id);
export const ALL_QUESTIONS = new Map<string, { q: Question; course: Course; module: number }>(
  COURSES.flatMap((course) => course.modules.flatMap((m) => [...m.quiz, ...m.study.steps].map((q) => [q.id, { q, course, module: m.id }] as const))),
);
