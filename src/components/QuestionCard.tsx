import { useMemo, useState } from 'react';
import type { Dir, Question } from '../types';
import { grade, parseNum, shuffle, type Input } from '../engine/grade';
import { recordAnswer, useProgress } from '../engine/progress';
import { Rich } from './Rich';

const DIRS: [Dir, string][] = [['up', '▲ Tăng'], ['same', '= Không đổi'], ['down', '▼ Giảm']];
const fmtNum = (n: number) => n.toLocaleString('vi-VN', { maximumFractionDigits: 3 });

export function answerText(q: Question): string {
  switch (q.kind) {
    case 'mcq': return q.right;
    case 'multi': return q.right.join(' · ');
    case 'num': return `${fmtNum(q.answer)} ${q.unit}`.trim();
    case 'dir': return q.rows.map(([k, d]) => `${k}: ${DIRS.find(([x]) => x === d)![1]}`).join(' · ');
  }
}

/** `exam`: không chấm ngay, chỉ báo câu trả lời lên trên. */
export function QuestionCard({ q, n, exam, onDone }: { q: Question; n: number; exam?: (i: Input | null) => void; onDone?: (ok: boolean) => void }) {
  const saved = useProgress().answers[q.id];
  const [round, setRound] = useState(0);
  const [sel, setSel] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [dirs, setDirs] = useState<(Dir | null)[]>(() => (q.kind === 'dir' ? q.rows.map(() => null) : []));
  const [result, setResult] = useState<boolean | null>(null);
  const opts = useMemo(() => (q.kind === 'mcq' ? shuffle([q.right, ...q.wrong], q.id + round) : q.kind === 'multi' ? shuffle([...q.right, ...q.wrong], q.id + round) : []), [q, round]);
  const locked = result !== null;

  const submit = (input: Input) => {
    if (exam) return;
    const ok = grade(q, input);
    setResult(ok); recordAnswer(q.id, ok); onDone?.(ok);
  };
  const pick = (o: string) => {
    if (q.kind === 'mcq') { setSel([o]); exam ? exam(o) : submit(o); }
    else { const next = sel.includes(o) ? sel.filter((x) => x !== o) : [...sel, o]; setSel(next); exam?.(next.length ? next : null); }
  };
  const setDir = (i: number, d: Dir) => { const next = dirs.map((x, j) => (j === i ? d : x)); setDirs(next); exam?.(next.every(Boolean) ? next : null); };
  const retry = () => { setRound(round + 1); setSel([]); setText(''); setDirs(dirs.map(() => null)); setResult(null); };
  const badNum = text.trim() !== '' && Number.isNaN(parseNum(text));
  const ready = q.kind === 'multi' ? sel.length > 0 : q.kind === 'num' ? text.trim() !== '' && !badNum : dirs.every(Boolean);

  return (
    <article className={`q${locked ? (result ? ' is-ok' : ' is-bad') : ''}`}>
      <p className="q-text"><span className="q-n">{n}</span><span><Rich text={q.q} />{q.kind === 'multi' && <em> Chọn mọi đáp án đúng.</em>}</span></p>
      {!exam && !locked && saved?.ok && <span className="chip ok">✓ Từng làm đúng</span>}
      {(q.kind === 'mcq' || q.kind === 'multi') && (
        <div className="opts">{opts.map((o) => {
          const right = q.kind === 'mcq' ? o === q.right : q.right.includes(o), on = sel.includes(o);
          const cls = !locked ? (on ? ' on' : '') : right ? ' right' : on ? ' wrong' : ' dim';
          return <button key={o} type="button" className={`opt${cls}`} aria-pressed={on} disabled={locked} onClick={() => pick(o)}>
            <span className="mark" aria-hidden>{locked && right ? '✓' : locked && on ? '✕' : on ? '●' : ''}</span>{o}{locked && (right || on) && <span className="sr-only">{right ? ' (đúng)' : ' (sai)'}</span>}</button>;
        })}</div>
      )}
      {q.kind === 'num' && (
        <form className="numrow" onSubmit={(e) => { e.preventDefault(); if (ready && !locked) submit(text); }}>
          <input inputMode="text" aria-label="Đáp số" placeholder="Nhập số" value={text} disabled={locked} onChange={(e) => { setText(e.target.value); exam?.(Number.isNaN(parseNum(e.target.value)) ? null : e.target.value); }} /> <span>{q.unit}</span>
          {badNum && <small role="alert">Chỉ nhập số, ví dụ 12,5</small>}
        </form>
      )}
      {q.kind === 'dir' && <div className="dirs">{q.rows.map(([k, d], i) => (
        <div key={k} className="dir" role="group" aria-label={k}><span>{k}</span><div>{DIRS.map(([v, name]) => (
          <button key={v} type="button" disabled={locked} aria-pressed={dirs[i] === v} className={locked ? (v === d ? 'right' : dirs[i] === v ? 'wrong' : 'dim') : dirs[i] === v ? 'on' : ''} onClick={() => setDir(i, v)}>{name}</button>))}</div></div>))}</div>}
      {!exam && !locked && q.kind !== 'mcq' && <button type="button" className="btn primary" disabled={!ready} onClick={() => submit(q.kind === 'multi' ? sel : q.kind === 'num' ? text : dirs)}>Kiểm tra</button>}
      <div aria-live="polite">{locked && (
        <div className={`why ${result ? 'ok' : 'bad'}`}>
          <b>{result ? '✓ Đúng' : '✕ Chưa đúng'}</b>{!result && q.kind === 'num' && <> · Đáp số: <b>{answerText(q)}</b></>}
          <p><Rich text={q.why} /></p>
          <button type="button" className="link" onClick={retry}>Làm lại</button>
        </div>)}</div>
    </article>
  );
}
