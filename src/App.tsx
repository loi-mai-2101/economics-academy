import { useEffect, useMemo, useState } from 'react';
import { ALL_QUESTIONS, MODULES } from './content';
import { ROADMAP, SOURCES } from './content/roadmap';
import { grade, shuffle, type Input } from './engine/grade';
import { dayKey, finishLesson, recordAnswer, recordExam, streak, useProgress, type Progress } from './engine/progress';
import { LessonView } from './components/LessonView';
import { QuestionCard, answerText } from './components/QuestionCard';
import { Cover } from './components/Diagrams';
import { BookOpen, Check, ClipboardCheck, Languages, Map as MapIcon, Moon, RotateCcw, Sun, X, type LucideIcon } from 'lucide-react';
import type { Module } from './types';

const go = (h: string) => { location.hash = h; };
function useRoute() {
  const [h, setH] = useState(location.hash);
  useEffect(() => {
    const on = () => { setH(location.hash); window.scrollTo(0, 0); };
    addEventListener('hashchange', on); return () => removeEventListener('hashchange', on);
  }, []);
  return h.replace(/^#\/?/, '').split('/');
}

/** Các bước của một chương: bài học, trắc nghiệm, tình huống. */
const stepsOf = (m: Module) => [...m.lessons.map((l, i) => ({ key: `${i + 1}`, name: l.title })), { key: 'quiz', name: 'Kiểm tra' }, { key: 'case', name: 'Tình huống' }];
function stepDone(p: Progress, m: Module, key: string) {
  if (key === 'quiz') return m.quiz.every((q) => p.answers[q.id]?.ok);
  if (key === 'case') return m.study.steps.every((q) => p.answers[q.id]?.ok);
  return !!p.lessons[`${m.id}-${key}`];
}
const pct = (p: Progress, m: Module) => { const s = stepsOf(m); return s.filter((x) => stepDone(p, m, x.key)).length / s.length; };
const dueIds = (p: Progress) => { const t = dayKey(); return Object.entries(p.answers).filter(([id, a]) => a.due <= t && ALL_QUESTIONS.has(id)).sort((x, y) => Number(x[1].ok) - Number(y[1].ok) || x[1].due.localeCompare(y[1].due)).map(([id]) => id); };

const Bar = ({ v, label }: { v: number; label: string }) => <div className="bar-out" role="progressbar" aria-label={label} aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${v * 100}%` }} /></div>;

const PARTS: [string, string, number[]][] = [
  ['Nhập môn', 'Cách nghĩ và công cụ dùng suốt khoá', [1, 2, 3]],
  ['Người mua và hãng', 'Phía sau đường cầu và đường cung', [4, 5, 6]],
  ['Thị trường và quyền lực', 'Khi nào thị trường tốt, khi nào bị thao túng', [7, 8, 9]],
  ['Mở rộng', 'Việc làm, thương mại, rủi ro', [10, 11, 12]],
  ['Chính sách và con người', 'Nhà nước làm gì, người thật cư xử ra sao', [13, 14, 15]],
];

function Home() {
  const p = useProgress(), due = dueIds(p).length;
  const next = MODULES.find((m) => pct(p, m) < 1), step = next && stepsOf(next).find((s) => !stepDone(p, next, s.key));
  const total = MODULES.reduce((a, m) => a + pct(p, m), 0) / MODULES.length, days = streak(p.days, dayKey());
  return (
    <>
      <section className="hero">
        <div>
          <h1>{total === 0 ? 'Kinh tế vi mô, học bằng cách kéo thử' : next && step ? `Tiếp tục: ${step.name}` : 'Bạn đã học hết 15 chương'}</h1>
          <p>{total === 0 ? 'Mỗi bài một ý, vài phút là xong. Bắt đầu từ chương 1, không cần biết gì trước.' : next ? `Chương ${next.id}: ${next.title}. ${next.goal}` : 'Thi cuối môn để kiểm tra lại toàn bộ.'}</p>
          <div className="hero-act">
            {next && step ? <a className="btn primary big" href={`#/m/${next.id}/${step.key}`}>{total === 0 ? 'Học bài đầu tiên' : 'Học tiếp'}</a> : <a className="btn primary big" href="#/exam">Thi cuối môn</a>}
            {due > 0 && <a className="btn big" href="#/review">Ôn {due} câu</a>}
          </div>
          {total > 0 && <div className="hero-bar"><Bar v={total} label="Tiến độ môn học" /><span>{Math.round(total * 100)}% môn học{days > 1 && ` · học ${days} ngày liên tiếp`}</span></div>}
        </div>
        <Cover id={next?.id ?? 2} />
      </section>
      {PARTS.map(([name, note, ids]) => <section key={name} className="part"><h2>{name}</h2><p className="sub">{note}</p>
        <ul className="cards">{ids.map((id) => { const m = MODULES[id - 1], v = pct(p, m), first = stepsOf(m).find((x) => !stepDone(p, m, x.key))?.key ?? '1'; return (
          <li key={id}><a href={`#/m/${id}/${first}`}><Cover id={id} /><b>{id}. {m.title}</b><p>{m.goal}</p><div className="card-foot">{v === 1 ? <span className="done"><Check aria-hidden /> Đã xong</span> : v > 0 ? <Bar v={v} label={`Tiến độ ${m.title}`} /> : <span>{m.lessons.length} bài học</span>}</div></a></li>); })}</ul></section>)}
    </>
  );
}

function ModuleView({ m, step }: { m: Module; step: string }) {
  const p = useProgress(), steps = stepsOf(m), i = Math.max(0, steps.findIndex((s) => s.key === step)), cur = steps[i], nx = steps[i + 1];
  const isLesson = i < m.lessons.length, qs = cur.key === 'quiz' ? m.quiz : m.study.steps;
  const after = nx ? `/m/${m.id}/${nx.key}` : m.id < MODULES.length ? `/m/${m.id + 1}/1` : '/exam';
  const nextName = nx ? nx.name : m.id < MODULES.length ? `Chương ${m.id + 1}: ${MODULES[m.id].title}` : 'Thi cuối môn';
  return (
    <div className="player">
      <header className="p-top">
        <a className="icon-btn" href="#/" aria-label="Về trang chính"><X aria-hidden /></a>
        <div className="p-mid"><b>{m.id}. {m.title}</b>
          <nav className="segs" aria-label="Các phần của chương">{steps.map((s) => <a key={s.key} href={`#/m/${m.id}/${s.key}`} title={s.name} aria-label={`${s.name}${stepDone(p, m, s.key) ? ' (đã xong)' : ''}`} aria-current={s.key === cur.key ? 'step' : undefined} className={stepDone(p, m, s.key) ? 'done' : ''}><i /><span>{s.name}</span></a>)}</nav></div>
      </header>
      <main className="p-main" key={`${m.id}-${cur.key}`}>
        {isLesson ? <LessonView lesson={m.lessons[i]} /> : (
          <section className="narrow">
            <h1>{cur.key === 'case' ? m.study.title : 'Kiểm tra nhanh'}</h1>
            <p className={cur.key === 'case' ? 'story' : 'sub'}>{cur.key === 'case' ? m.study.story : `${m.quiz.length} câu. Câu sai sẽ tự quay lại trong mục Ôn tập.`}</p>
            {qs.map((q, n) => <QuestionCard key={q.id} q={q} n={n + 1} />)}
          </section>
        )}
        {i === 0 && <p className="refs">Đọc thêm: {m.refs}. <a href="#/roadmap">Xem nguồn</a></p>}
      </main>
      <footer className="p-foot"><div>
        {i > 0 ? <a className="btn big" href={`#/m/${m.id}/${steps[i - 1].key}`}>Quay lại</a> : <span />}
        <button className="btn primary big" onClick={() => { if (isLesson) finishLesson(`${m.id}-${cur.key}`); go(after); }}>Tiếp: {nextName}</button>
      </div></footer>
    </div>
  );
}

function Review() {
  const p = useProgress();
  const [batch, setBatch] = useState(() => dueIds(p).slice(0, 10)), [done, setDone] = useState(0);
  const left = dueIds(p).length;
  return (
    <>
      <h1>Ôn tập</h1>
      <p className="sub">Đúng thì gặp lại sau 1, 3, 7 rồi 21 ngày. Sai thì gặp lại ngay.</p>
      {batch.length === 0 ? <p className="empty">Chưa có câu nào đến hạn. Làm trắc nghiệm ở các chương, câu cần ôn sẽ tự về đây.</p> : <>
        {batch.map((id, n) => { const e = ALL_QUESTIONS.get(id)!; return <div key={id}><p className="crumb">Chương {e.module}: {MODULES[e.module - 1].title}{id.includes('-c') && ` · Tình huống: ${MODULES[e.module - 1].study.story}`}</p><QuestionCard q={e.q} n={n + 1} onDone={() => setDone((d) => d + 1)} /></div>; })}
        {done >= batch.length && <div className="foot"><span>{left > 0 ? `Còn ${left} câu đến hạn.` : 'Đã ôn hết câu đến hạn.'}</span><button className="btn primary" onClick={() => { setBatch(dueIds(p).slice(0, 10)); setDone(0); scrollTo(0, 0); }}>{left > 0 ? 'Ôn tiếp' : 'Xong'}</button></div>}
      </>}
    </>
  );
}

function Exam() {
  const p = useProgress();
  const [seed, setSeed] = useState<string | null>(null), [ans, setAns] = useState<Record<string, Input | null>>({}), [score, setScore] = useState<number | null>(null);
  const qs = useMemo(() => (seed ? MODULES.flatMap((m) => shuffle(m.quiz, seed + m.id).slice(0, 2)) : []), [seed]);
  const n = qs.filter((q) => ans[q.id] != null).length;
  const start = () => { setAns({}); setScore(null); setSeed(String(Date.now())); scrollTo(0, 0); };
  if (!seed) return <><h1>Thi cuối môn</h1><p className="sub">30 câu, mỗi chương 2 câu, không giới hạn giờ. Chỉ biết đúng sai sau khi nộp.</p>{p.exam && <p>Lần gần nhất ({p.exam.date}): <b>{p.exam.score}/{p.exam.total}</b></p>}<button className="btn primary" onClick={start}>Bắt đầu thi</button></>;
  if (score !== null) {
    const wrong = qs.filter((q) => !(ans[q.id] != null && grade(q, ans[q.id]!)));
    return <><h1>{score}/{qs.length} câu đúng</h1><p className="sub">{score >= 24 ? 'Đạt. Bạn đã nắm Vi mô 1.' : 'Mốc đạt là 24 câu. Xem lại các câu dưới đây rồi thi lại.'}</p>
      {wrong.map((q) => <article className="q is-bad" key={q.id}><p className="q-text"><span>{q.q}</span></p><div className="why bad"><b>Đáp án: {answerText(q)}</b><p>{q.why}</p><a className="link" href={`#/m/${ALL_QUESTIONS.get(q.id)!.module}/1`}>Học lại chương {ALL_QUESTIONS.get(q.id)!.module}</a></div></article>)}
      <button className="btn primary" onClick={start}>Thi lại với đề khác</button></>;
  }
  const submit = () => { let s = 0; for (const q of qs) { const a = ans[q.id], ok = a != null && grade(q, a); if (ok) s++; recordAnswer(q.id, ok); } recordExam(s, qs.length); setScore(s); scrollTo(0, 0); };
  return <><h1>Thi cuối môn</h1>{qs.map((q, i) => <QuestionCard key={seed + q.id} q={q} n={i + 1} exam={(a) => setAns((o) => ({ ...o, [q.id]: a }))} />)}
    <div className="foot"><span>Đã trả lời {n}/{qs.length}</span><button className="btn primary" disabled={n === 0} onClick={submit}>{n < qs.length ? `Nộp bài (còn ${qs.length - n} câu trống)` : 'Nộp bài'}</button></div></>;
}

function Terms() {
  const [s, setS] = useState('');
  const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const rows = MODULES.flatMap((m) => m.terms.map((t) => ({ ...t, m: m.id }))).filter((t) => norm(t.vi + ' ' + t.en).includes(norm(s))).sort((a, b) => a.en.localeCompare(b.en));
  return <><h1>Thuật ngữ</h1><p className="sub">Học song ngữ để đọc được tài liệu tiếng Anh.</p>
    <input className="search" type="search" placeholder="Tìm tiếng Việt hoặc tiếng Anh" aria-label="Tìm thuật ngữ" value={s} onChange={(e) => setS(e.target.value)} />
    {rows.length ? <dl className="terms">{rows.map((t) => <div key={t.en}><dt>{t.en}<span>{t.vi}</span></dt><dd>{t.def} <a href={`#/m/${t.m}/1`}>Chương {t.m}</a></dd></div>)}</dl> : <p className="empty">Không có thuật ngữ nào khớp “{s}”.</p>}</>;
}

function Roadmap() {
  return <><h1>Lộ trình cử nhân</h1><p className="sub">Dựng theo chương trình của LSE (Anh) và MIT (Mỹ). Mới mở môn Vi mô 1, các môn sau sẽ được thêm dần.</p>
    {ROADMAP.map((s) => <section key={s.name} className="stage"><h2>{s.name}</h2><p className="sub">{s.note}</p><ul className="courses">{s.courses.map((c) => <li key={c.en} className={c.open ? 'open' : ''}><div><b>{c.title}</b><small>{c.en}</small></div><p>{c.why}</p><span className="map">{c.map}</span>{c.open ? <a className="btn primary" href="#/">Vào học</a> : <span className="chip">Chưa mở</span>}</li>)}</ul></section>)}
    <h2>Nguồn tham khảo</h2><p className="sub">Nội dung trong app được viết mới, không chép từ các nguồn này. Bấm để đọc thêm (cần mạng).</p>
    <ul className="sources">{SOURCES.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.name}</a><p>{s.use}</p></li>)}</ul></>;
}

const NAV: [string, string, LucideIcon][] = [['', 'Học', BookOpen], ['review', 'Ôn tập', RotateCcw], ['exam', 'Thi', ClipboardCheck], ['terms', 'Thuật ngữ', Languages], ['roadmap', 'Lộ trình', MapIcon]];
export function App() {
  const r = useRoute(), p = useProgress(), due = dueIds(p).length;
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light');
  const flip = () => { const t = theme === 'dark' ? 'light' : 'dark'; setTheme(t); document.documentElement.dataset.theme = t; try { localStorage.setItem('economics_academy_theme_v1', t); } catch { /* bỏ qua */ } };
  const m = r[0] === 'm' ? MODULES[Number(r[1]) - 1] : undefined;
  if (m) return <ModuleView m={m} step={r[2] ?? '1'} />;
  const page = NAV.some(([k]) => k === r[0]) ? r[0] : '';
  return (
    <div className="shell">
      <nav className="rail" aria-label="Chính">
        {NAV.map(([k, name, I]) => <a key={k} href={`#/${k}`} aria-current={page === k ? 'page' : undefined}><I aria-hidden /><span>{name}</span>{k === 'review' && due > 0 && <em aria-label={`${due} câu cần ôn`}>{due}</em>}</a>)}
        <button type="button" onClick={flip}>{theme === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />}<span>{theme === 'dark' ? 'Nền sáng' : 'Nền tối'}</span></button>
      </nav>
      <main key={page} className={page ? 'narrow' : 'wide'}>{page === 'review' ? <Review /> : page === 'exam' ? <Exam /> : page === 'terms' ? <Terms /> : page === 'roadmap' ? <Roadmap /> : <Home />}</main>
    </div>
  );
}
