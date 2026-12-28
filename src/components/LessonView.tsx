import type { Block, Lesson } from '../types';
import { LABS } from '../labs';
import { Lightbulb, TriangleAlert } from 'lucide-react';
import { Bars, Flow, Pic } from './Diagrams';
import { Rich } from './Rich';
import { symbolsIn } from './symbols';

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'p': return <p><Rich text={b.text} /></p>;
    case 'ex': return <div className="note ex"><Lightbulb aria-hidden /><p><b>Ví dụ. </b><Rich text={b.text} /></p></div>;
    case 'warn': return <div className="note warn"><TriangleAlert aria-hidden /><p><b>Hay nhầm. </b><Rich text={b.text} /></p></div>;
    case 'f': return <div className="formula"><span>{b.text}</span>{b.note && <small>{b.note}</small>}</div>;
    case 'list': return <ul>{b.items.map((i) => <li key={i}><Rich text={i} /></li>)}</ul>;
    case 'table': return <div className="scroll"><table><thead><tr>{b.head.map((h, i) => <th key={i}><Rich text={h} /></th>)}</tr></thead><tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich text={c} /></td>)}</tr>)}</tbody></table></div>;
    case 'flow': return <Flow {...b} />;
    case 'bars': return <Bars {...b} />;
    case 'pic': return <Pic id={b.id} />;
    case 'lab': { const L = LABS[b.id]; return <L />; }
  }
}
export const LessonView = ({ lesson }: { lesson: Lesson }) => { const sy = symbolsIn(lesson); return (
  <article className="lesson"><h2>{lesson.title}</h2><p className="idea">{lesson.idea}</p>{sy.length > 0 && <dl className="symbols" aria-label="Ký hiệu trong bài">{sy.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}{lesson.blocks.map((b, i) => <BlockView key={i} b={b} />)}</article>
); };
