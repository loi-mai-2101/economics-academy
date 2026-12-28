import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ALL_QUESTIONS, MODULES, PARTS } from './content';
import { ROADMAP, SOURCES } from './content/roadmap';
import { grade, shuffle } from './engine/grade';
import { dayKey, finishLesson, recordAnswer, recordExam, streak, useProgress, type Progress } from './engine/progress';
import { blank, draftOf, flush, forgetScroll, getResume, inputOf, patchResume, saveDrafts, saveScroll, scrollOf, slotOf, useKept, useResume, type Draft, type Resume } from './engine/resume';
import { LessonView } from './components/LessonView';
import { QuestionCard, answerText } from './components/QuestionCard';
import { Cover } from './components/Diagrams';
import { BookOpen, Check, ClipboardCheck, Languages, Map as MapIcon, Moon, RotateCcw, Sun, Undo2, X, type LucideIcon } from 'lucide-react';
import type { Module, Question } from './types';

const go = (h: string) => { location.hash = h; };
const routeNow = () => location.hash.replace(/^#\/?/, '');
/** Trang hiện tại. Mỗi trang nhớ vị trí cuộn riêng: quay lại là về đúng chỗ cũ, trang mới thì ở đầu. */
function useRoute() {
  const [route, setRoute] = useState(routeNow), shown = useRef(route);
  useEffect(() => {
    history.scrollRestoration = 'manual';
    // Hash đổi trước khi vẽ lại: lúc đó vị trí cuộn không còn thuộc về trang đang hiện.
    const onScroll = () => { if (routeNow() === shown.current) saveScroll(shown.current, scrollY); };
    const onHash = () => { if (routeNow() !== shown.current) leave(shown.current); setRoute(routeNow()); };
    const onHide = () => { if (document.visibilityState === 'hidden') flush(); };
    addEventListener('hashchange', onHash); addEventListener('scroll', onScroll, { passive: true });
    addEventListener('pagehide', flush); document.addEventListener('visibilitychange', onHide);
    return () => { removeEventListener('hashchange', onHash); removeEventListener('scroll', onScroll); removeEventListener('pagehide', flush); document.removeEventListener('visibilitychange', onHide); };
  }, []);
  useLayoutEffect(() => {
    const y = scrollOf(route); let on = true;
    shown.current = route; scrollTo(0, y);
    // Lần tải đầu, phông chữ vào sau làm trang dài ra: đặt lại, trừ khi người học đã tự cuộn.
    const at = scrollY; document.fonts?.ready.then(() => { if (on && Math.abs(scrollY - at) < 2) scrollTo(0, y); });
    return () => { on = false; };
  }, [route]);
  return route;
}

/** Bài tập ở một trang: đã làm mấy câu, còn dở không. Trang không phải bài tập thì undefined. */
function activity(route: string, r: Resume): { name: string; done: number; total: number; open: boolean } | undefined {
  const [a, id, step] = route.split('/');
  const count = (ids: string[], slot: (id: string) => string, ok: (d: Draft, id: string) => boolean) => ids.filter((x) => { const e = ALL_QUESTIONS.get(x); return !!e && ok(draftOf(r, slot(x), e.q), x); }).length;
  const make = (name: string, done: number, total: number) => ({ name, done, total, open: done < total });
  if (a === 'm' && (step === 'quiz' || step === 'case')) {
    const m = MODULES[Number(id) - 1]; if (!m) return undefined;
    const ids = (step === 'quiz' ? m.quiz : m.study.steps).map((q) => q.id);
    return make(`${step === 'quiz' ? 'Kiểm tra' : 'Tình huống'} chương ${m.id}`, count(ids, slotOf.study, (d) => d.seen), ids.length);
  }
  if (a === 'review' && r.review) return make('Ôn tập', count(r.review.ids, (x) => slotOf.review(r.review!.batch, x), (d) => d.seen), r.review.ids.length);
  if (a === 'exam' && r.exam) return { ...make('Bài thi', count(r.exam.ids, (x) => slotOf.exam(r.exam!.seed, x), (d, x) => inputOf(ALL_QUESTIONS.get(x)!.q, d) !== null), r.exam.ids.length), open: !r.exam.wrong };
  return undefined;
}
/** Rời một bài đang làm dở thì ghi lại để hiện nút quay về. */
function leave(route: string) {
  const r = getResume(), act = activity(route, r);
  if (act) patchResume({ last: act.open && (act.done > 0 || scrollOf(route) > 100 || route === 'exam') ? route : undefined });
}
function ResumePill({ route }: { route: string }) {
  const r = useResume(), act = r.last !== undefined && r.last !== route ? activity(r.last, r) : undefined;
  if (!act?.open) return null;
  return <div className="resume" role="status"><a href={`#/${r.last}`}><Undo2 aria-hidden /><span>Làm tiếp: {act.name} ({act.done}/{act.total})</span></a><button type="button" aria-label="Ẩn nút làm tiếp" onClick={() => patchResume({ last: undefined })}><X aria-hidden /></button></div>;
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

function Home() {
  const p = useProgress(), due = dueIds(p).length;
  const next = MODULES.find((m) => pct(p, m) < 1), step = next && stepsOf(next).find((s) => !stepDone(p, next, s.key));
  const total = MODULES.reduce((a, m) => a + pct(p, m), 0) / MODULES.length, days = streak(p.days, dayKey());
  return (
    <>
      <section className="hero">
        <div>
          <h1>{total === 0 ? 'Kinh tế vi mô, học bằng cách kéo thử' : next && step ? `Tiếp tục: ${step.name}` : `Bạn đã học hết ${MODULES.length} chương`}</h1>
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
  const p = useProgress(), r = useResume(), steps = stepsOf(m), i = Math.max(0, steps.findIndex((s) => s.key === step)), cur = steps[i], nx = steps[i + 1];
  const isLesson = i < m.lessons.length, qs = cur.key === 'quiz' ? m.quiz : m.study.steps;
  const route = `m/${m.id}/${cur.key}`, act = activity(route, r);
  const redo = () => { saveDrafts(Object.fromEntries(qs.map((q) => { const k = slotOf.study(q.id); return [k, blank(q, draftOf(r, k, q).round + 1)]; }))); scrollTo(0, 0); };
  // Bấm Tiếp là đã xong trang này: lần sau mở lại thì đọc từ đầu. Bài tập còn dở thì vẫn giữ chỗ.
  const forward = () => { if (isLesson) finishLesson(`${m.id}-${cur.key}`); go(after); if (!act?.open) forgetScroll(route); };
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
            {act && act.done > 0 && <p className="sub redo">Đã làm {act.done}/{act.total} câu. <button type="button" className="link" onClick={redo}>Làm lại từ đầu</button></p>}
            {qs.map((q, n) => <QuestionCard key={q.id} q={q} n={n + 1} slot={slotOf.study(q.id)} />)}
          </section>
        )}
        {i === 0 && <p className="refs">Đọc thêm: {m.refs}. <a href="#/roadmap">Xem nguồn</a></p>}
      </main>
      <footer className="p-foot"><div>
        {i > 0 ? <a className="btn big" href={`#/m/${m.id}/${steps[i - 1].key}`}>Quay lại</a> : <span />}
        <button className="btn primary big" onClick={forward}>Tiếp: {nextName}</button>
      </div></footer>
    </div>
  );
}

type Batch = NonNullable<Resume['review']>;
const newBatch = (p: Progress): Batch => ({ batch: String(Date.now()), ids: dueIds(p).slice(0, 10), day: dayKey(), at: Date.now() });
/** Lượt ôn còn dở, hoặc vừa làm hôm nay, thì mở lại đúng lượt đó. */
function openBatch(p: Progress): Batch {
  const r = getResume(), b = r.review;
  return b && b.ids.length > 0 && b.ids.every((id) => ALL_QUESTIONS.has(id)) && (b.day === dayKey() || activity('review', r)!.open) ? b : newBatch(p);
}
function Review() {
  const p = useProgress(), r = useResume();
  const [b, setB] = useState(() => openBatch(p)), batch = b.ids;
  useEffect(() => { if (getResume().review?.batch !== b.batch) patchResume({ review: b }); }, [b]);
  const left = dueIds(p).length, act = activity('review', r), over = r.review?.batch === b.batch && !!act && !act.open;
  return (
    <>
      <h1>Ôn tập</h1>
      <p className="sub">Đúng thì gặp lại sau 1, 3, 7 rồi 21 ngày. Sai thì gặp lại ngay.</p>
      {batch.length === 0 ? <p className="empty">Chưa có câu nào đến hạn. Làm trắc nghiệm ở các chương, câu cần ôn sẽ tự về đây.</p> : <>
        {batch.map((id, n) => { const e = ALL_QUESTIONS.get(id)!; return <div key={id}><p className="crumb">Chương {e.module}: {MODULES[e.module - 1].title}{id.includes('-c') && ` · Tình huống: ${MODULES[e.module - 1].study.story}`}</p><QuestionCard q={e.q} n={n + 1} slot={slotOf.review(b.batch, id)} /></div>; })}
        {over && <div className="foot"><span>{left > 0 ? `Còn ${left} câu đến hạn.` : 'Đã ôn hết câu đến hạn.'}</span><button className="btn primary" onClick={() => { setB(newBatch(p)); scrollTo(0, 0); }}>{left > 0 ? 'Ôn tiếp' : 'Xong'}</button></div>}
      </>}
    </>
  );
}

function Exam() {
  const p = useProgress(), r = useResume(), x = r.exam && r.exam.ids.every((id) => ALL_QUESTIONS.has(id)) ? r.exam : undefined;
  const qs = (x?.ids ?? []).map((id) => ALL_QUESTIONS.get(id)!.q), total = MODULES.length * 2, pass = Math.ceil(total * 0.8);
  const start = () => { const seed = String(Date.now()); patchResume({ exam: { seed, ids: MODULES.flatMap((m) => shuffle(m.quiz, seed + m.id).slice(0, 2)).map((q) => q.id), at: Date.now() } }); scrollTo(0, 0); };
  if (!x) return <><h1>Thi cuối môn</h1><p className="sub">{total} câu, mỗi chương 2 câu, không giới hạn giờ. Chỉ biết đúng sai sau khi nộp.</p>{p.exam && <p>Lần gần nhất ({p.exam.date}): <b>{p.exam.score}/{p.exam.total}</b></p>}<button className="btn primary" onClick={start}>Bắt đầu thi</button></>;
  if (x.wrong) {
    const wrong = qs.filter((q) => x.wrong!.includes(q.id)), score = qs.length - wrong.length;
    return <><h1>{score}/{qs.length} câu đúng</h1><p className="sub">{score >= pass ? 'Đạt. Bạn đã nắm Vi mô 1.' : `Mốc đạt là ${pass} câu. Xem lại các câu dưới đây rồi thi lại.`}</p>
      {wrong.map((q) => <article className="q is-bad" key={q.id}><p className="q-text"><span>{q.q}</span></p><div className="why bad"><b>Đáp án: {answerText(q)}</b><p>{q.why}</p><a className="link" href={`#/m/${ALL_QUESTIONS.get(q.id)!.module}/1`}>Học lại chương {ALL_QUESTIONS.get(q.id)!.module}</a></div></article>)}
      <button className="btn primary" onClick={start}>Thi lại với đề khác</button></>;
  }
  const answer = (q: Question) => inputOf(q, draftOf(r, slotOf.exam(x.seed, q.id), q));
  const n = qs.filter((q) => answer(q) !== null).length;
  const submit = () => {
    const wrong: string[] = [];
    for (const q of qs) { const i = answer(q), ok = i !== null && grade(q, i); if (!ok) wrong.push(q.id); recordAnswer(q.id, ok); }
    recordExam(qs.length - wrong.length, qs.length); patchResume({ exam: { ...x, wrong, at: Date.now() } }); scrollTo(0, 0);
  };
  return <><h1>Thi cuối môn</h1>{qs.map((q, i) => <QuestionCard key={x.seed + q.id} q={q} n={i + 1} slot={slotOf.exam(x.seed, q.id)} exam />)}
    <div className="foot"><span>Đã trả lời {n}/{qs.length}</span><button className="btn primary" disabled={n === 0} onClick={submit}>{n < qs.length ? `Nộp bài (còn ${qs.length - n} câu trống)` : 'Nộp bài'}</button></div></>;
}

function Terms() {
  const [s, setS] = useKept('terms.search', '');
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
  const route = useRoute(), r = route.split('/'), p = useProgress(), due = dueIds(p).length;
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light');
  const flip = () => { const t = theme === 'dark' ? 'light' : 'dark'; setTheme(t); document.documentElement.dataset.theme = t; try { localStorage.setItem('economics_academy_theme_v1', t); } catch { /* bỏ qua */ } };
  const m = r[0] === 'm' ? MODULES[Number(r[1]) - 1] : undefined;
  if (m) return <><ModuleView m={m} step={r[2] ?? '1'} /><ResumePill route={route} /></>;
  const page = NAV.some(([k]) => k === r[0]) ? r[0] : '';
  return (
    <div className="shell">
      <nav className="rail" aria-label="Chính">
        {NAV.map(([k, name, I]) => <a key={k} href={`#/${k}`} aria-current={page === k ? 'page' : undefined}><I aria-hidden /><span>{name}</span>{k === 'review' && due > 0 && <em aria-label={`${due} câu cần ôn`}>{due}</em>}</a>)}
        <button type="button" onClick={flip}>{theme === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />}<span>{theme === 'dark' ? 'Nền sáng' : 'Nền tối'}</span></button>
      </nav>
      <main key={page} className={page ? 'narrow' : 'wide'}>{page === 'review' ? <Review /> : page === 'exam' ? <Exam /> : page === 'terms' ? <Terms /> : page === 'roadmap' ? <Roadmap /> : <Home />}</main>
      <ResumePill route={route} />
    </div>
  );
}
