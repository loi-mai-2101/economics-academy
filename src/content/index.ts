import m01 from './m01'; import m02 from './m02'; import m03 from './m03'; import m04 from './m04'; import m05 from './m05';
import m06 from './m06'; import m07 from './m07'; import m08 from './m08'; import m09 from './m09'; import m10 from './m10';
import m11 from './m11'; import m12 from './m12'; import m13 from './m13'; import m14 from './m14'; import m15 from './m15';
import type { Question } from '../types';

export const MODULES = [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14, m15];
export const ALL_QUESTIONS = new Map<string, { q: Question; module: number }>(
  MODULES.flatMap((m) => [...m.quiz, ...m.study.steps].map((q) => [q.id, { q, module: m.id }] as const)),
);
/** Các phần ở trang chính: tên, ghi chú, số chương. Chương mới phải nằm trong đúng một phần. */
export const PARTS: [string, string, number[]][] = [
  ['Nhập môn', 'Cách nghĩ và công cụ dùng suốt khoá', [1, 2, 3]],
  ['Người mua và hãng', 'Phía sau đường cầu và đường cung', [4, 5, 6]],
  ['Thị trường và quyền lực', 'Khi nào thị trường tốt, khi nào bị thao túng', [7, 8, 9]],
  ['Mở rộng', 'Việc làm, thương mại, rủi ro', [10, 11, 12]],
  ['Chính sách và con người', 'Nhà nước làm gì, người thật cư xử ra sao', [13, 14, 15]],
];
