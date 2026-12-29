import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, BookOpen, Check, Languages, Map as MapIcon, Moon, RotateCcw, Sun, Undo2, X, type LucideIcon } from 'lucide-react';
import { ALL_QUESTIONS, COURSES, courseById } from './courses';
import { FRAME, ROADMAP, YEAR, pageOf } from './roadmap';
import { grade, shuffle } from './engine/grade';
import { dayKey, finishLesson, recordAnswer, recordExam, streak, useProgress, visit, type Progress } from './engine/progress';
import { blank, canon, draftOf, flush, forgetScroll, getResume, inputOf, patchResume, saveDrafts, saveScroll, scrollOf, slotOf, useKept, useResume, type Draft, type Exam as ExamState, type Resume } from './engine/resume';
import { Cover } from './components/Diagrams';
import { LessonView } from './components/LessonView';
import { QuestionCard, answerText } from './components/QuestionCard';
import { Rich } from './components/Rich';
import type { Course, Module, Question } from './types';

const go = (h: string) => { location.hash = h; };
/** Địa chỉ: #/ · #/c/<môn> · #/c/<môn>/<chương>/<phần> · #/c/<môn>/exam · #/review · #/terms · #/roadmap */
const routeNow = () => canon(location.hash.replace(/^#\/?/, ''));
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
function activity(route: string, r: Resume): { name: string; course?: Course; done: number; total: number; open: boolean } | undefined {
  const [a, cid, id, step] = route.split('/'), c = a === 'c' ? courseById(cid) : undefined;
  const make = (name: string, ids: string[], slot: (id: string) => string, ok: (d: Draft, q: Question) => boolean, course?: Course) => {
    const done = ids.filter((x) => { const e = ALL_QUESTIONS.get(x); return !!e && ok(draftOf(r, slot(x), e.q), e.q); }).length;
    return { name, course, done, total: ids.length, open: done < ids.length };
  };
  const seen = (d: Draft) => d.seen;
  if (c && (step === 'quiz' || step === 'case')) {
    const m = c.modules[Number(id) - 1];
    return m && make(`${step === 'quiz' ? 'Kiểm tra' : 'Tình huống'} chương ${m.id}`, (step === 'quiz' ? m.quiz : m.study.steps).map((q) => q.id), slotOf.study, seen, c);
  }
  if (a === 'review' && r.review) { const b = r.review; return make('Ôn tập', b.ids, (x) => slotOf.review(b.batch, x), seen); }
  const x = c && id === 'exam' ? r.exams[c.id] : undefined;
  return x && { ...make('Bài thi', x.ids, (q) => slotOf.exam(x.seed, q), (d, q) => inputOf(q, d) !== null, c), open: !x.wrong };
}
/** Rời một bài đang làm dở thì ghi lại để hiện nút quay về. */
function leave(route: string) {
  const r = getResume(), act = activity(route, r);
  if (act) patchResume({ last: act.open && (act.done > 0 || scrollOf(route) > 100 || route.endsWith('/exam')) ? route : undefined });
}
function ResumePill({ route }: { route: string }) {
  const r = useResume(), act = r.last !== undefined && r.last !== route ? activity(r.last, r) : undefined;
  if (!act?.open) return null;
  const where = act.course && act.course.id !== route.split('/')[1] ? `, ${act.course.title}` : '';
  return <div className="resume" role="status"><a href={`#/${r.last}`}><Undo2 aria-hidden /><span>Làm tiếp: {act.name}{where} ({act.done}/{act.total})</span></a><button type="button" aria-label="Ẩn nút làm tiếp" onClick={() => patchResume({ last: undefined })}><X aria-hidden /></button></div>;
}

const lessonKey = (c: Course, m: Module, k: string) => `${c.id === 'micro1' ? '' : `${c.id}/`}${m.id}-${k}`;
const stepsOf = (m: Module) => [...m.lessons.map((l, i) => ({ key: `${i + 1}`, name: l.title })), { key: 'quiz', name: 'Kiểm tra' }, { key: 'case', name: 'Tình huống' }];
function stepDone(p: Progress, c: Course, m: Module, key: string) {
  if (key === 'quiz') return m.quiz.every((q) => p.answers[q.id]?.ok);
  if (key === 'case') return m.study.steps.every((q) => p.answers[q.id]?.ok);
  return !!p.lessons[lessonKey(c, m, key)];
}
const pct = (p: Progress, c: Course, m: Module) => { const s = stepsOf(m); return s.filter((x) => stepDone(p, c, m, x.key)).length / s.length; };
const coursePct = (p: Progress, c: Course) => c.modules.reduce((a, m) => a + pct(p, c, m), 0) / c.modules.length;
function nextStep(p: Progress, c: Course) {
  for (const m of c.modules) { const s = stepsOf(m).find((x) => !stepDone(p, c, m, x.key)); if (s) return { m, s, path: `/c/${c.id}/${m.id}/${s.key}` }; }
  return null;
}
const dueIds = (p: Progress) => { const t = dayKey(); return Object.entries(p.answers).filter(([id, a]) => a.due <= t && ALL_QUESTIONS.has(id)).sort((x, y) => Number(x[1].ok) - Number(y[1].ok) || x[1].due.localeCompare(y[1].due)).map(([id]) => id); };

const Bar = ({ v, label }: { v: number; label: string }) => <div className="bar-out" role="progressbar" aria-label={label} aria-valuenow={Math.round(v * 100)} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${v * 100}%` }} /></div>;
const CardFoot = ({ v, idle, label }: { v: number; idle: string; label: string }) => <div className="card-foot">{v === 1 ? <span className="done"><Check aria-hidden /> Đã xong</span> : v > 0 ? <Bar v={v} label={label} /> : <span>{idle}</span>}</div>;
const countLessons = (c: Course) => c.modules.reduce((a, m) => a + m.lessons.length, 0);

function Home() {
  const p = useProgress(), due = dueIds(p).length, days = streak(p.days, dayKey());
  const started = p.last !== undefined && Object.keys(p.lessons).length + Object.keys(p.answers).length > 0;
  const cur = (started && courseById(p.last!.split('/')[2])) || COURSES.find((c) => coursePct(p, c) < 1) || COURSES[0];
  const nx = nextStep(p, cur);
  return (
    <>
      {YEAR > 1 && <a className="back" href={pageOf(YEAR - 1)}><ArrowLeft aria-hidden /> Trang năm {YEAR - 1}</a>}
      <section className="hero">
        <div>
          <h1>{!started ? 'Học kinh tế bằng cách kéo thử' : nx ? nx.s.name : `Xong môn ${cur.title}`}</h1>
          <p>{!started ? 'Chương trình cử nhân theo khung Anh – Mỹ, viết ngắn và dễ hiểu. ' + (YEAR > 1 ? `Đây là phần năm ${YEAR}, dành cho người đã học xong năm ${YEAR - 1}.` : 'Bắt đầu từ Vi mô 1, không cần biết gì trước.') : nx ? `${cur.title}, chương ${nx.m.id}: ${nx.m.title}` : 'Thi cuối môn để kiểm tra lại, hoặc chọn môn tiếp theo bên dưới.'}</p>
          <div className="hero-act">
            <a className="btn primary big" href={nx ? `#${nx.path}` : `#/c/${cur.id}/exam`}>{!started ? 'Học bài đầu tiên' : nx ? 'Học tiếp' : 'Thi cuối môn'}</a>
            {due > 0 && <a className="btn big" href="#/review">Ôn {due} câu</a>}
          </div>
          {started && <div className="hero-bar"><Bar v={coursePct(p, cur)} label="Tiến độ môn đang học" /><span>{Math.round(coursePct(p, cur) * 100)}% môn {cur.title}{days > 1 && ` · học ${days} ngày liên tiếp`}</span></div>}
        </div>
        <Cover body={cur.covers[nx?.m.id ?? cur.face]} />
      </section>
      {ROADMAP.map((s, i) => { const page = pageOf(i + 1), open = s.courses.map((x) => courseById(x.id)).filter((c): c is Course => !!c); return open.length === 0 && !(page && i + 1 > YEAR) ? null : (
        <section key={s.name} className="part"><h2>{s.name}</h2><p className="sub">{s.note}</p>
          <ul className="cards">{open.map((c) => <li key={c.id}><a href={`#/c/${c.id}`}><Cover body={c.covers[c.face]} /><b>{c.title}</b><p>{c.tagline}</p><CardFoot v={coursePct(p, c)} idle={`${c.modules.length} chương, ${countLessons(c)} bài`} label={`Tiến độ ${c.title}`} /></a></li>)}
            {page && s.courses.map((x) => <li key={x.id}><a href={`${page}#/c/${x.id}`}><b>{x.title}</b><p>{x.why}</p><div className="card-foot"><span>Mở ở trang {s.name.toLowerCase()}</span></div></a></li>)}</ul></section>); })}
    </>
  );
}

function CourseHome({ c }: { c: Course }) {
  const p = useProgress(), nx = nextStep(p, c), v = coursePct(p, c), exam = p.exams[c.id];
  return (
    <>
      <a className="back" href="#/"><ArrowLeft aria-hidden /> Tất cả môn học</a>
      <section className="hero">
        <div><h1>{c.title}</h1><p>{c.tagline} {c.needs}</p>
          <div className="hero-act">
            {nx && <a className="btn primary big" href={`#${nx.path}`}>{v === 0 ? 'Bắt đầu học' : `Học tiếp chương ${nx.m.id}`}</a>}
            <a className={`btn big${nx ? '' : ' primary'}`} href={`#/c/${c.id}/exam`}>Thi cuối môn{exam && ` (lần trước ${exam.score}/${exam.total})`}</a>
          </div>
          {v > 0 && <div className="hero-bar"><Bar v={v} label="Tiến độ môn học" /><span>{Math.round(v * 100)}% hoàn thành</span></div>}
        </div>
        <Cover body={c.covers[c.face]} />
      </section>
      {c.parts.map((part) => <section key={part.name} className="part"><h2>{part.name}</h2><p className="sub">{part.note}</p>
        <ul className="cards">{part.modules.map((id) => { const m = c.modules[id - 1], first = stepsOf(m).find((x) => !stepDone(p, c, m, x.key))?.key ?? '1'; return (
          <li key={id}><a href={`#/c/${c.id}/${id}/${first}`}><Cover body={c.covers[id]} /><b>{id}. {m.title}</b><p>{m.goal}</p><CardFoot v={pct(p, c, m)} idle={`${m.lessons.length} bài học`} label={`Tiến độ ${m.title}`} /></a></li>); })}</ul></section>)}
      <section className="part"><h2>Nguồn tham khảo</h2><p className="sub">Nội dung được viết mới, không chép từ các nguồn này. Bấm để đọc thêm (cần mạng).</p><Sources list={c.sources} /></section>
    </>
  );
}
const Sources = ({ list }: { list: Course['sources'] }) => <ul className="sources">{list.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.name}</a><p>{s.use}</p></li>)}</ul>;

function ModuleView({ c, m, step }: { c: Course; m: Module; step: string }) {
  const p = useProgress(), r = useResume(), steps = stepsOf(m), i = Math.max(0, steps.findIndex((s) => s.key === step)), cur = steps[i], nx = steps[i + 1];
  const isLesson = i < m.lessons.length, qs = cur.key === 'quiz' ? m.quiz : m.study.steps, base = `/c/${c.id}`, last = m.id === c.modules.length;
  const route = `c/${c.id}/${m.id}/${cur.key}`, act = activity(route, r);
  const redo = () => { saveDrafts(Object.fromEntries(qs.map((q) => { const k = slotOf.study(q.id); return [k, blank(q, draftOf(r, k, q).round + 1)]; }))); scrollTo(0, 0); };
  // Bấm Tiếp là đã xong trang này: lần sau mở lại thì đọc từ đầu. Bài tập còn dở thì vẫn giữ chỗ.
  const forward = () => { if (isLesson) finishLesson(lessonKey(c, m, cur.key)); go(after); if (!act?.open) forgetScroll(route); };
  const after = nx ? `${base}/${m.id}/${nx.key}` : last ? `${base}/exam` : `${base}/${m.id + 1}/1`;
  const nextName = nx ? nx.name : last ? 'Thi cuối môn' : `Chương ${m.id + 1}: ${c.modules[m.id].title}`;
  useEffect(() => visit(`${base}/${m.id}/${cur.key}`), [base, m.id, cur.key]);
  return (
    <div className="player">
      <header className="p-top">
        <a className="icon-btn" href={`#${base}`} aria-label={`Về trang môn ${c.title}`}><X aria-hidden /></a>
        <div className="p-mid"><b>{m.id}. {m.title}</b>
          <nav className="segs" aria-label="Các phần của chương">{steps.map((s) => { const ok = stepDone(p, c, m, s.key); return <a key={s.key} href={`#${base}/${m.id}/${s.key}`} title={s.name} aria-label={`${s.name}${ok ? ' (đã xong)' : ''}`} aria-current={s.key === cur.key ? 'step' : undefined} className={ok ? 'done' : ''}><i /><span>{s.name}</span></a>; })}</nav></div>
      </header>
      <main className="p-main" key={`${c.id}-${m.id}-${cur.key}`}>
        {isLesson ? <LessonView lesson={m.lessons[i]} course={c} /> : (
          <section className="narrow">
            <h1>{cur.key === 'case' ? m.study.title : 'Kiểm tra nhanh'}</h1>
            <p className={cur.key === 'case' ? 'story' : 'sub'}>{cur.key === 'case' ? <Rich text={m.study.story} /> : `${m.quiz.length} câu. Câu sai sẽ tự quay lại trong mục Ôn tập.`}</p>
            {act && act.done > 0 && <p className="sub redo">Đã làm {act.done}/{act.total} câu. <button type="button" className="link" onClick={redo}>Làm lại từ đầu</button></p>}
            {qs.map((q, n) => <QuestionCard key={q.id} q={q} n={n + 1} slot={slotOf.study(q.id)} />)}
          </section>
        )}
        {i === 0 && <p className="refs">Đọc thêm: {m.refs}. <a href={`#${base}`}>Xem nguồn</a></p>}
      </main>
      <footer className="p-foot"><div>
        {i > 0 ? <a className="btn big" href={`#${base}/${m.id}/${steps[i - 1].key}`}>Quay lại</a> : <span />}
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
      {batch.length === 0 ? <p className="empty">Chưa có câu nào đến hạn. Làm phần Kiểm tra ở các chương, câu cần ôn sẽ tự về đây.</p> : <>
        {batch.map((id, n) => { const e = ALL_QUESTIONS.get(id)!, m = e.course.modules[e.module - 1]; return <div key={id}><p className="crumb">{e.course.title}, chương {e.module}: {m.title}{m.study.steps.includes(e.q) && <> · Tình huống: <Rich text={m.study.story} /></>}</p><QuestionCard q={e.q} n={n + 1} slot={slotOf.review(b.batch, id)} /></div>; })}
        {over && <div className="foot"><span>{left > 0 ? `Còn ${left} câu đến hạn.` : 'Đã ôn hết câu đến hạn.'}</span><button className="btn primary" onClick={() => { setB(newBatch(p)); scrollTo(0, 0); }}>{left > 0 ? 'Ôn tiếp' : 'Xong'}</button></div>}
      </>}
    </>
  );
}

const EXAM = 30;
function Exam({ c }: { c: Course }) {
  const p = useProgress(), old = p.exams[c.id], per = Math.ceil(EXAM / c.modules.length);
  const r = useResume(), kept = r.exams[c.id], x = kept?.ids.every((id) => ALL_QUESTIONS.has(id)) ? kept : undefined;
  const qs = (x?.ids ?? []).map((id) => ALL_QUESTIONS.get(id)!.q), pass = Math.ceil(qs.length * 0.8);
  const put = (e: ExamState) => { patchResume({ exams: { ...getResume().exams, [c.id]: e } }); scrollTo(0, 0); };
  const start = () => {
    // Mỗi chương góp đều, thừa thì bớt ngẫu nhiên, rồi giữ thứ tự chương.
    const seed = String(Date.now()), picked = shuffle(c.modules.flatMap((m) => shuffle(m.quiz, seed + m.id).slice(0, per)), seed).slice(0, EXAM);
    put({ seed, ids: c.modules.flatMap((m) => m.quiz.filter((q) => picked.includes(q))).map((q) => q.id), at: Date.now() });
  };
  const back = <a className="back" href={`#/c/${c.id}`}><ArrowLeft aria-hidden /> {c.title}</a>;
  if (!x) return <>{back}<h1>Thi cuối môn {c.title}</h1><p className="sub">{EXAM} câu rải đều các chương, không giới hạn giờ. Chỉ biết đúng sai sau khi nộp.</p>{old && <p>Lần gần nhất ({old.date.split('-').reverse().join('/')}): <b>{old.score}/{old.total}</b></p>}<button className="btn primary big" onClick={start}>Bắt đầu thi</button></>;
  if (x.wrong) {
    const wrong = qs.filter((q) => x.wrong!.includes(q.id)), score = qs.length - wrong.length;
    return <>{back}<h1>{score}/{qs.length} câu đúng</h1><p className="sub">{score >= pass ? `Đạt. Bạn đã nắm môn ${c.title}.` : `Mốc đạt là ${pass} câu. Xem lại các câu dưới đây rồi thi lại.`}</p>
      {wrong.map((q) => { const mod = ALL_QUESTIONS.get(q.id)!.module; return <article className="q is-bad" key={q.id}><p className="q-text"><span><Rich text={q.q} /></span></p><div className="why bad"><b>Đáp án: <Rich text={answerText(q)} /></b><p><Rich text={q.why} /></p><a className="link" href={`#/c/${c.id}/${mod}/1`}>Học lại chương {mod}</a></div></article>; })}
      <button className="btn primary" onClick={start}>Thi lại với đề khác</button></>;
  }
  const answer = (q: Question) => inputOf(q, draftOf(r, slotOf.exam(x.seed, q.id), q)), n = qs.filter((q) => answer(q) !== null).length;
  const submit = () => {
    const wrong: string[] = [];
    for (const q of qs) { const i = answer(q), ok = i !== null && grade(q, i); if (!ok) wrong.push(q.id); if (i !== null) recordAnswer(q.id, ok); }
    recordExam(c.id, qs.length - wrong.length, qs.length); put({ ...x, wrong, at: Date.now() });
  };
  return <>{back}<h1>Thi cuối môn {c.title}</h1>{qs.map((q, i) => <QuestionCard key={x.seed + q.id} q={q} n={i + 1} slot={slotOf.exam(x.seed, q.id)} exam />)}
    <div className="foot"><span>Đã trả lời {n}/{qs.length}</span><button className="btn primary" disabled={n === 0} onClick={submit}>{n < qs.length ? `Nộp bài (còn ${qs.length - n} câu trống)` : 'Nộp bài'}</button></div></>;
}

function Terms() {
  const [s, setS] = useKept<string>('terms/search', ''), [cid, setCid] = useKept<string>('terms/course', '');
  const norm = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const rows = useMemo(() => COURSES.flatMap((c) => c.modules.flatMap((m) => m.terms.map((t) => ({ ...t, c, m: m.id, key: norm(`${t.vi} ${t.en}`) })))).sort((a, b) => a.en.localeCompare(b.en)), []);
  const hit = rows.filter((t) => (!cid || t.c.id === cid) && t.key.includes(norm(s)));
  return <><h1>Thuật ngữ</h1><p className="sub">Học song ngữ để đọc được tài liệu tiếng Anh.</p>
    <div className="find"><input className="search" type="search" placeholder="Tìm tiếng Việt hoặc tiếng Anh" aria-label="Tìm thuật ngữ" value={s} onChange={(e) => setS(e.target.value)} />
      <select aria-label="Lọc theo môn" value={cid} onChange={(e) => setCid(e.target.value)}><option value="">Mọi môn</option>{COURSES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</select></div>
    {hit.length ? <dl className="terms">{hit.map((t) => <div key={`${t.c.id}${t.m}${t.en}`}><dt>{t.en}<span>{t.vi}</span></dt><dd><Rich text={t.def} /> <a href={`#/c/${t.c.id}/${t.m}/1`}>{t.c.title}, chương {t.m}</a></dd></div>)}</dl> : <p className="empty">Không có thuật ngữ nào khớp “{s}”.</p>}</>;
}

function Roadmap() {
  return <><h1>Lộ trình cử nhân</h1><p className="sub">Dựng theo chương trình của LSE (Anh) và MIT (Mỹ).</p>
    {ROADMAP.map((s, i) => <section key={s.name} className="stage"><h2>{s.name}</h2><p className="sub">{s.note}</p><ul className="courses">{s.courses.map((x) => { const c = courseById(x.id); return <li key={x.id}><div><b>{x.title}</b><small>{x.en}</small></div><p>{x.why}{c && ` ${c.needs}`}</p><span className="map">{x.map}</span>{c ? <a className="btn" href={`#/c/${x.id}`}>Vào học</a> : pageOf(i + 1) ? <a className="btn" href={`${pageOf(i + 1)}#/c/${x.id}`}>Mở trang năm {i + 1}</a> : <span className="chip">Chưa mở</span>}</li>; })}</ul></section>)}
    <section className="stage"><h2>Khung chương trình</h2><p className="sub">Nguồn riêng của từng môn nằm ở cuối trang môn đó.</p><Sources list={FRAME} /></section></>;
}

const NAV: [string, string, LucideIcon][] = [['', 'Học', BookOpen], ['review', 'Ôn tập', RotateCcw], ['terms', 'Thuật ngữ', Languages], ['roadmap', 'Lộ trình', MapIcon]];
export function App() {
  const route = useRoute(), r = route.split('/'), p = useProgress(), due = dueIds(p).length;
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light');
  const flip = () => { const t = theme === 'dark' ? 'light' : 'dark'; setTheme(t); document.documentElement.dataset.theme = t; try { localStorage.setItem('economics_academy_theme_v1', t); } catch { /* bỏ qua */ } };
  const c = r[0] === 'c' ? courseById(r[1]) : undefined, m = c?.modules[Number(r[2]) - 1];
  if (c && m) return <><ModuleView c={c} m={m} step={r[3] ?? '1'} /><ResumePill route={route} /></>;
  const page = NAV.some(([k]) => k === r[0]) ? r[0] : '', exam = !!c && r[2] === 'exam';
  const narrow = page !== '' || exam;
  return (
    <div className="shell">
      <nav className="rail" aria-label="Chính">
        {NAV.map(([k, name, I]) => <a key={k} href={`#/${k}`} aria-current={page === k ? 'page' : undefined}><I aria-hidden /><span>{name}</span>{k === 'review' && due > 0 && <em aria-label={`${due} câu cần ôn`}>{due}</em>}</a>)}
        <button type="button" onClick={flip}>{theme === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />}<span>{theme === 'dark' ? 'Nền sáng' : 'Nền tối'}</span></button>
      </nav>
      <main key={r.join('/')} className={narrow ? 'narrow' : 'wide'}>{c ? (exam ? <Exam c={c} /> : <CourseHome c={c} />) : page === 'review' ? <Review /> : page === 'terms' ? <Terms /> : page === 'roadmap' ? <Roadmap /> : <Home />}</main>
      <ResumePill route={route} />
    </div>
  );
}
