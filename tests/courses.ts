// Nạp mọi môn từ thư mục (app dùng import.meta.glob của Vite, ở đây chạy bằng Node).
import { existsSync, readdirSync } from 'node:fs';
import type { Course } from '../src/types';

const root = new URL('../src/courses/', import.meta.url);
export const courseIds = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(new URL(`${d.name}/index.ts`, root))).map((d) => d.name).sort();
export const COURSES: Course[] = await Promise.all(courseIds.map(async (id) => ((await import(`../src/courses/${id}/index.ts`)) as { default: Course }).default));
export const QUESTIONS = new Map(COURSES.flatMap((c) => c.modules.flatMap((m) => [...m.quiz, ...m.study.steps])).map((q) => [q.id, q]));
