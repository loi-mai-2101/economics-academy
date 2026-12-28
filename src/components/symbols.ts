// Ký hiệu xuất hiện trong bài thì được giải nghĩa ngay đầu bài. Dò tự động theo bảng `symbols` của môn.
import type { Block, Course, Lesson } from '../types';

const textOf = (b: Block, c: Course): string => {
  switch (b.t) {
    case 'list': case 'steps': return b.items.join(' ');
    case 'table': return [...b.head, ...b.rows.flat()].join(' ');
    case 'lab': case 'pic': return c.symbolsIn[b.id] ?? '';
    case 'flow': return b.steps.map((s) => s.slice(1).join(' ')).join(' ');
    case 'bars': return b.title;
    case 'm': return `${b.tex} ${b.note ?? ''}`;
    case 'code': return '';
    default: return b.text;
  }
};
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export function symbolsOf(l: Lesson, c: Course): [string, string][] {
  const text = ` ${l.idea} ${l.blocks.map((b) => textOf(b, c)).join(' ')} `;
  // Khoá dạng `\\bar x` là LaTeX: dò đúng nguyên văn trong công thức.
  return c.symbols.filter(([s]) => s.startsWith('`') ? text.includes(s.slice(1, -1)) : new RegExp(`(?<![\\p{L}\\p{N}\\\\])${esc(s)}(?![\\p{L}\\p{N}'’])`, 'u').test(text));
}
