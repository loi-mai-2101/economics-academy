// Hàm viết tắt để soạn nội dung. Đáp án đúng luôn ghi riêng; app tự xáo thứ tự khi hiện.
import type { IconName } from './components/icons';
import type { Block, Course, Dir, Module, Question } from './types';

type Draft = Question extends infer Q ? (Q extends Question ? Omit<Q, 'id'> : never) : never;

export const p = (text: string): Block => ({ t: 'p', text });
export const ex = (text: string): Block => ({ t: 'ex', text });
export const note = (text: string): Block => ({ t: 'note', text });
export const warn = (text: string): Block => ({ t: 'warn', text });
export const f = (text: string, note?: string): Block => ({ t: 'f', text, note });
/** Công thức LaTeX. Trong chuỗi '…' phải viết hai gạch chéo: m('\\\\frac{a}{b}'). */
export const m = (tex: string, note?: string): Block => ({ t: 'm', tex, note });
export const steps = (title: string, ...items: string[]): Block => ({ t: 'steps', title, items });
export const code = (text: string, out?: string): Block => ({ t: 'code', text, out });
export const list = (...items: string[]): Block => ({ t: 'list', items });
export const table = (head: string[], ...rows: string[][]): Block => ({ t: 'table', head, rows });
export const flow = (...steps: [IconName, string, string?][]): Block => ({ t: 'flow', steps });
export const bars = (title: string, unit: string, rows: [string, number][], line?: [string, number]): Block => ({ t: 'bars', title, unit, rows, line });
export const pic = (id: string): Block => ({ t: 'pic', id });
export const lab = (id: string): Block => ({ t: 'lab', id });

export const mcq = (q: string, right: string, wrong: string[], why: string): Draft => ({ kind: 'mcq', q, right, wrong, why });
export const multi = (q: string, right: string[], wrong: string[], why: string): Draft => ({ kind: 'multi', q, right, wrong, why });
/** `answer` viết thành phép tính để máy tính, không gõ tay kết quả. */
export const num = (q: string, answer: number, unit: string, why: string, tol = 0.01): Draft => ({ kind: 'num', q, answer, unit, why, tol });
export const dir = (q: string, rows: [string, Dir][], why: string): Draft => ({ kind: 'dir', q, rows, why });

type ModuleDraft = Omit<Module, 'quiz' | 'study' | 'terms'> & {
  quiz: Draft[];
  study: { title: string; story: string; steps: Draft[] };
  terms: [string, string, string][];
};

/** Mã câu hỏi theo vị trí: thêm câu mới thì thêm vào CUỐI danh sách để không lệch tiến độ đã lưu. */
export function defineModule(m: ModuleDraft): Module {
  const pre = `m${String(m.id).padStart(2, '0')}`;
  return {
    ...m,
    quiz: m.quiz.map((q, i) => ({ ...q, id: `${pre}-q${i + 1}` }) as Question),
    study: { ...m.study, steps: m.study.steps.map((q, i) => ({ ...q, id: `${pre}-c${i + 1}` }) as Question) },
    terms: m.terms.map(([vi, en, def]) => ({ vi, en, def })),
  };
}

/** Gắn tiền tố môn vào mã câu hỏi. Vi mô 1 giữ mã cũ để không mất tiến độ đã lưu. */
export function defineCourse(c: Course): Course {
  if (c.id === 'micro1') return c;
  const tag = (q: Question): Question => ({ ...q, id: `${c.id}.${q.id}` });
  return { ...c, modules: c.modules.map((x) => ({ ...x, quiz: x.quiz.map(tag), study: { ...x.study, steps: x.study.steps.map(tag) } })) };
}
