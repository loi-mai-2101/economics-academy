// Ký hiệu xuất hiện trong bài thì được giải nghĩa ngay đầu bài. Dò tự động, không phải khai tay.
import type { Block, LabId, Lesson } from '../types';

const MEANING: [string, string][] = [
  ['P', 'giá'], ['Q', 'lượng'], ['Qd', 'lượng muốn mua'], ['Qs', 'lượng muốn bán'], ['ΔQ', 'phần Q thay đổi (Δ là “thay đổi”)'], ['E', 'độ co giãn'],
  ['U', 'hữu dụng, mức hài lòng'], ['MU', 'vui thêm từ một món nữa'], ['MRS', 'tỉ lệ thay thế biên'], ['MB', 'lợi ích biên'], ['MC', 'chi phí biên, của đơn vị kế tiếp'], ['MR', 'doanh thu biên, thu thêm từ đơn vị kế tiếp'],
  ['FC', 'chi phí cố định'], ['VC', 'chi phí biến đổi'], ['TC', 'tổng chi phí'], ['ATC', 'chi phí bình quân mỗi đơn vị'], ['AVC', 'chi phí biến đổi bình quân'],
  ['MPL', 'phần một thợ nữa làm thêm được'], ['MPK', 'phần một máy nữa làm thêm được'], ['VMPL', 'số tiền một thợ nữa làm ra'], ['CS', 'phần lời của người mua'], ['PS', 'phần lời của người bán'], ['DWL', 'phần lợi mất trắng'],
  ['PV', 'giá trị quy về hôm nay'], ['FV', 'số tiền trong tương lai'], ['NPV', 'lời lỗ quy về hôm nay'], ['EV', 'trung bình của ván may rủi'], ['EU', 'hữu dụng trung bình'], ['β', 'mức coi trọng tương lai'],
];
const IN_LAB: Partial<Record<LabId, string>> = { cost: 'MC ATC AVC', firm: 'P MC MR ATC AVC', monopoly: 'P MC MR', labour: 'VMPL', elasticity: 'E' };

const textOf = (b: Block): string => {
  switch (b.t) {
    case 'list': return b.items.join(' ');
    case 'table': return [...b.head, ...b.rows.flat()].join(' ');
    case 'lab': return IN_LAB[b.id] ?? '';
    case 'flow': return b.steps.flat().join(' ');
    case 'bars': return b.title;
    case 'pic': return b.id === 'zones' ? 'AVC ATC' : '';
    default: return b.text;
  }
};
export function symbolsIn(l: Lesson): [string, string][] {
  const text = ` ${l.idea} ${l.blocks.map(textOf).join(' ')} `;
  return MEANING.filter(([s]) => new RegExp(`(?<![\\p{L}\\p{N}])${s}(?![\\p{L}\\p{N}'’])`, 'u').test(text));
}
