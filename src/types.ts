// Hợp đồng dữ liệu của khoá học. Sửa ở đây thì sửa cả scripts/verify.ts.

export type LabId =
  | 'ppf' | 'trade' | 'market' | 'elasticity' | 'surplus' | 'control' | 'tax' | 'tariff'
  | 'externality' | 'budget' | 'cost' | 'firm' | 'monopoly' | 'game' | 'labour' | 'lorenz' | 'lemons';

/** Chữ trong khối hỗ trợ **đậm**. */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'ex'; text: string }      // ví dụ
  | { t: 'warn'; text: string }    // hiểu lầm hay gặp
  | { t: 'f'; text: string; note?: string } // công thức
  | { t: 'list'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'lab'; id: LabId }
  | { t: 'flow'; steps: [icon: IconName, title: string, note?: string][]; loop?: boolean }
  | { t: 'bars'; title: string; unit: string; rows: [string, number][]; line?: [string, number] }
  | { t: 'pic'; id: PicId };

export type PicId = 'slopes' | 'indiff' | 'lrac' | 'zones' | 'ladder' | 'prospect';
export type IconName = 'up' | 'down' | 'box' | 'queue' | 'scale' | 'coins' | 'store' | 'people' | 'fund' | 'heal' | 'eye' | 'sign' | 'dice' | 'factory' | 'smoke' | 'home' | 'calendar' | 'zero';

export interface Lesson { title: string; idea: string; blocks: Block[] }

export type Dir = 'up' | 'down' | 'same';

export type Question = { id: string; q: string; why: string } & (
  | { kind: 'mcq'; right: string; wrong: string[] }
  | { kind: 'multi'; right: string[]; wrong: string[] }
  | { kind: 'num'; answer: number; unit: string; tol: number }
  | { kind: 'dir'; rows: [string, Dir][] }
);

export interface CaseStudy { title: string; story: string; steps: Question[] }

export interface Term { vi: string; en: string; def: string }

export interface Module {
  id: number;
  title: string;
  goal: string; // học xong làm được gì
  refs: string; // đối chiếu: bài giảng MIT 14.01 (Fall 2023) và chương CORE Econ
  lessons: Lesson[];
  quiz: Question[];
  study: CaseStudy;
  terms: Term[];
}
