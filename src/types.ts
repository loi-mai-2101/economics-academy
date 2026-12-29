// Hợp đồng dữ liệu của toàn bộ khoá học. Sửa ở đây thì sửa cả scripts/verify.ts và CAM-NANG.md.
import type { ComponentType, ReactNode } from 'react';
import type { IconName } from './components/icons';

/** Chữ hỗ trợ **đậm** và công thức trong dòng viết giữa hai dấu ` (cú pháp LaTeX). */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'ex'; text: string }      // ví dụ
  | { t: 'note'; text: string }    // ghi chú trung tính
  | { t: 'warn'; text: string }    // hiểu lầm hay gặp
  | { t: 'f'; text: string; note?: string } // công thức viết bằng chữ thường
  | { t: 'm'; tex: string; note?: string }  // công thức LaTeX (phân số, ma trận, tổng, tích phân)
  | { t: 'steps'; title: string; items: string[] } // lời giải từng bước, bấm để mở dần
  | { t: 'code'; text: string; out?: string }      // mã Python và kết quả in ra
  | { t: 'list'; items: string[] }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'lab'; id: string }
  | { t: 'pic'; id: string }
  | { t: 'flow'; steps: [icon: IconName, title: string, note?: string][] }
  | { t: 'bars'; title: string; unit: string; rows: [string, number][]; line?: [string, number] };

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
  refs: string; // đối chiếu với bài giảng / chương sách gốc
  lessons: Lesson[];
  quiz: Question[];
  study: CaseStudy;
  terms: Term[];
}

export interface Pic { alt: string; box: string; body: ReactNode }

export interface Course {
  id: string;
  title: string;
  en: string;
  tagline: string;   // một câu mời học
  needs: string;     // cần học trước gì, viết cho người học
  sources: { name: string; use: string; url: string }[];
  parts: { name: string; note: string; modules: number[] }[];
  modules: Module[];
  labs: Record<string, ComponentType>;
  pics: Record<string, Pic>;
  /** Hình bìa từng chương, vẽ trong khung 124×98. */
  covers: Record<number, ReactNode>;
  /** Chương có hình bìa đại diện cho cả môn. */
  face: number;
  /** Ký hiệu → nghĩa; app tự hiện ở đầu bài nào có dùng. */
  /** [ký hiệu, nghĩa, các chương áp dụng?]. Cùng ký hiệu đổi nghĩa giữa các chương thì khai nhiều dòng. */
  symbols: [string, string, number[]?][];
  /** Ký hiệu nằm trong đồ thị hoặc hình, cách nhau bằng dấu cách. */
  symbolsIn: Record<string, string>;
}
