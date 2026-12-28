import { useMemo } from 'react';
import type { Dir, Question } from '../types';
import { grade, parseNum, shuffle, type Input } from '../engine/grade';
import { recordAnswer, useProgress } from '../engine/progress';
import { blank, draftOf, inputOf, saveDrafts, useResume, type Draft } from '../engine/resume';
import { Rich } from './Rich';

const DIRS: [Dir, string][] = [['up', '▲ Tăng'], ['same', '= Không đổi'], ['down', '▼ Giảm']];
const fmtNum = (n: number) => n.toLocaleString('vi-VN', { maximumFractionDigits: Math.abs(n) < 1 ? 5 : 3 });

export function answerText(q: Question): string {
  switch (q.kind) {
    case 'mcq': return q.right;
    case 'multi': return q.right.join(' · ');
    case 'num': return `${fmtNum(q.answer)} ${q.unit}`.trim();
    case 'dir': return q.rows.map(([k, d]) => `${k}: ${DIRS.find(([x]) => x === d)![1]}`).join(' · ');
  }
}

/** Câu trả lời nằm ở kho `resume` theo `slot`, nên rời trang rồi quay lại vẫn còn. `exam`: không chấm ngay. */
export function QuestionCard({ q, n, slot, exam }: { q: Question; n: number; slot: string; exam?: boolean }) {
  const saved = useProgress().answers[q.id];
  const d = draftOf(useResume(), slot, q), { round, sel, text, dirs, ok: result } = d;
  const opts = useMemo(() => (q.kind === 'mcq' ? shuffle([q.right, ...q.wrong], q.id + round) : q.kind === 'multi' ? shuffle([...q.right, ...q.wrong], q.id + round) : []), [q, round]);
  const locked = result !== null;
  const save = (p: Partial<Draft>) => saveDrafts({ [slot]: { ...d, ...p } });

  const submit = (input: Input, p: Partial<Draft> = {}) => { const ok = grade(q, input); save({ ...p, ok, seen: true }); recordAnswer(q.id, ok); };
  const pick = (o: string) => {
    if (q.kind === 'mcq') exam ? save({ sel: [o] }) : submit(o, { sel: [o] });
    else save({ sel: sel.includes(o) ? sel.filter((x) => x !== o) : [...sel, o] });
  };
  const setDir = (i: number, v: Dir) => save({ dirs: dirs.map((x, j) => (j === i ? v : x)) });
  const retry = () => save({ ...blank(q, round + 1), seen: true });
  const badNum = text.trim() !== '' && Number.isNaN(parseNum(text));
  const ready = inputOf(q, d) !== null;

  return (
    <article className={`q${locked ? (result ? ' is-ok' : ' is-bad') : ''}`}>
      <p className="q-text"><span className="q-n">{n}</span><span><Rich text={q.q} />{q.kind === 'multi' && <em> Chọn mọi đáp án đúng.</em>}</span></p>
      {!exam && !locked && saved?.ok && <span className="chip ok">✓ Từng làm đúng</span>}
      {(q.kind === 'mcq' || q.kind === 'multi') && (
        <div className="opts">{opts.map((o) => {
          const right = q.kind === 'mcq' ? o === q.right : q.right.includes(o), on = sel.includes(o);
          const cls = !locked ? (on ? ' on' : '') : right ? ' right' : on ? ' wrong' : ' dim';
          return <button key={o} type="button" className={`opt${cls}`} aria-pressed={on} disabled={locked} onClick={() => pick(o)}>
            <span className="mark" aria-hidden>{locked && right ? '✓' : locked && on ? '✕' : on ? '●' : ''}</span><span><Rich text={o} /></span>{locked && (right || on) && <span className="sr-only">{right ? ' (đúng)' : ' (sai)'}</span>}</button>;
        })}</div>
      )}
      {q.kind === 'num' && (
        <form className="numrow" onSubmit={(e) => { e.preventDefault(); if (ready && !locked && !exam) submit(text); }}>
          <input inputMode="text" aria-label="Đáp số" placeholder="Nhập số" value={text} disabled={locked} onChange={(e) => save({ text: e.target.value })} /> <span>{q.unit}</span>
          {badNum && <small role="alert">Chỉ nhập số, ví dụ 12,5</small>}
        </form>
      )}
      {q.kind === 'dir' && <div className="dirs">{q.rows.map(([k, want], i) => (
        <div key={k} className="dir" role="group" aria-label={k}><span><Rich text={k} /></span><div>{DIRS.map(([v, name]) => (
          <button key={v} type="button" disabled={locked} aria-pressed={dirs[i] === v} className={locked ? (v === want ? 'right' : dirs[i] === v ? 'wrong' : 'dim') : dirs[i] === v ? 'on' : ''} onClick={() => setDir(i, v)}>{name}</button>))}</div></div>))}</div>}
      {!exam && !locked && q.kind !== 'mcq' && <button type="button" className="btn primary" disabled={!ready} onClick={() => submit(q.kind === 'multi' ? sel : q.kind === 'num' ? text : dirs)}>Kiểm tra</button>}
      <div aria-live="polite">{locked && (
        <div className={`why ${result ? 'ok' : 'bad'}`}>
          <b>{result ? '✓ Đúng' : '✕ Chưa đúng'}</b>{!result && q.kind === 'num' && <> · Đáp số: <b><Rich text={answerText(q)} /></b></>}
          <p><Rich text={q.why} /></p>
          <button type="button" className="link" onClick={retry}>Làm lại</button>
        </div>)}</div>
    </article>
  );
}
