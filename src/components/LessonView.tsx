import { useLayoutEffect, useRef } from 'react';
import { Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { Block, Course, Lesson } from '../types';
import { useKept } from '../engine/resume';
import { LabId } from '../labs/kit';
import { Bars, Flow, Pic } from './Diagrams';
import { Rich, tex } from './Rich';
import { symbolsOf } from './symbols';

/** Công thức rộng hơn màn hình thì thu chữ lại cho vừa (nhỏ nhất 14px), khỏi phải cuộn ngang. */
function MathBlock({ b }: { b: Extract<Block, { t: 'm' }> }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = box.current!, fit = () => {
      el.style.fontSize = '';
      for (let px = 22; px > 14 && el.scrollWidth > el.clientWidth + 1; px--) el.style.fontSize = `${px - 1}px`;
    };
    fit(); addEventListener('resize', fit); document.fonts?.ready.then(() => el.isConnected && fit());
    return () => removeEventListener('resize', fit);
  }, [b.tex]);
  return <div className="formula math" ref={box}><span dangerouslySetInnerHTML={{ __html: tex(b.tex, true) }} />{b.note && <small><Rich text={b.note} /></small>}</div>;
}

function Steps({ id, title, items }: Extract<Block, { t: 'steps' }> & { id: string }) {
  const [n, setN] = useKept<number>(id, 1);
  return (
    <div className="worked"><b><Rich text={title} /></b>
      <ol>{items.slice(0, n).map((s, i) => <li key={i}><Rich text={s} /></li>)}</ol>
      {n < items.length && <button type="button" className="btn" onClick={() => setN(n + 1)}>Bước tiếp theo ({n}/{items.length})</button>}
    </div>
  );
}

function BlockView({ b, c }: { b: Block; c: Course }) {
  switch (b.t) {
    case 'p': return <p><Rich text={b.text} /></p>;
    case 'ex': return <div className="note ex"><Lightbulb aria-hidden /><p><b>Ví dụ. </b><Rich text={b.text} /></p></div>;
    case 'note': return <div className="note"><Info aria-hidden /><p><b>Lưu ý. </b><Rich text={b.text} /></p></div>;
    case 'warn': return <div className="note warn"><TriangleAlert aria-hidden /><p><b>Hay nhầm. </b><Rich text={b.text} /></p></div>;
    case 'f': return <div className="formula"><span>{b.text}</span>{b.note && <small><Rich text={b.note} /></small>}</div>;
    case 'm': return <MathBlock b={b} />;
    case 'steps': return <Steps id={`${c.id}/${b.title}`} {...b} />;
    case 'code': return <figure className="code"><pre>{b.text}</pre>{b.out && <><figcaption>In ra</figcaption><pre className="out">{b.out}</pre></>}</figure>;
    case 'list': return <ul>{b.items.map((i) => <li key={i}><Rich text={i} /></li>)}</ul>;
    case 'table': return <div className="scroll"><table><thead><tr>{b.head.map((h, i) => <th key={i}><Rich text={h} /></th>)}</tr></thead><tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}><Rich text={x} /></td>)}</tr>)}</tbody></table></div>;
    case 'flow': return <Flow {...b} />;
    case 'bars': return <Bars {...b} />;
    case 'pic': return <Pic pic={c.pics[b.id]} />;
    case 'lab': { const L = c.labs[b.id]; return <LabId.Provider value={`${c.id}.${b.id}`}><L /></LabId.Provider>; }
  }
}
export function LessonView({ lesson, course }: { lesson: Lesson; course: Course }) {
  const sy = symbolsOf(lesson, course);
  return (
    <article className="lesson"><h2>{lesson.title}</h2><p className="idea"><Rich text={lesson.idea} /></p>
      {sy.length > 0 && <dl className="symbols" aria-label="Ký hiệu trong bài">{sy.map(([k, v]) => <div key={k}><dt><Rich text={k} /></dt><dd><Rich text={v} /></dd></div>)}</dl>}
      {lesson.blocks.map((b, i) => <BlockView key={i} b={b} c={course} />)}
    </article>
  );
}
