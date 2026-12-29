// Mở mọi màn hình của một môn trong Chromium ẩn, ở cỡ máy tính và điện thoại; kéo mọi thanh trượt; dò xem thử thách có đạt được không.
//   npm run sweep -- macro1         → in lỗi, lưu ảnh đồ thị/hình vào $SHOTS (mặc định /tmp/econ-shots/<môn>)
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
import { existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

//   npm run sweep -- macro1 3 5     → chỉ chương 3 và 5 (nhanh, dùng khi đang sửa)
const id = process.argv[2], onlyCh = process.argv.slice(3); if (!id) throw new Error('Thiếu mã môn');
const shots = join(process.env.SHOTS ?? '/tmp/econ-shots', id); rmSync(shots, { recursive: true, force: true }); mkdirSync(shots, { recursive: true });
const cache = [process.env.PLAYWRIGHT_BROWSERS_PATH, join(homedir(), 'Library/Caches/ms-playwright'), join(homedir(), '.cache/ms-playwright')].find((d) => d && existsSync(d)) ?? '';
const find = (d, n = 0) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() && n < 3 ? find(join(d, e.name), n + 1) : /^(chrome-headless-shell|headless_shell)$/.test(e.name) ? [join(d, e.name)] : []));
const exe = existsSync(cache) && find(cache).at(-1);
if (!exe) throw new Error('Không thấy Chromium có sẵn trong máy');
// Chỉ nạp đúng môn đang kiểm: môn khác đang viết dở không làm hỏng lượt kiểm này.
const only = { name: 'only-one-course', enforce: 'pre', transform: (s, f) => (f.split('?')[0].endsWith('/src/courses/index.ts') ? s.replace("'./*/index.ts'", `'./${id}/index.ts'`) : null) };
const server = process.env.URL_BASE ? null : await createServer({ plugins: [only], server: { port: 5300 + Math.floor(Math.random() * 500), strictPort: false }, logLevel: 'error', cacheDir: `node_modules/.vite-sweep-${id}` });
await server?.listen();
const base = process.env.URL_BASE ?? server.resolvedUrls.local[0];
const browser = await chromium.launch({ executablePath: exe, args: ['--mute-audio'] });

const run = async (name, width, height, deep, share = () => true) => {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const issues = []; page.on('pageerror', (e) => issues.push(`lỗi JS: ${e.message}`)); page.on('console', (m) => m.type() === 'error' && issues.push(`console: ${m.text().slice(0, 200)}`));
  page.on('request', (r) => { if (!r.url().startsWith(base) && !/^(data|blob):/.test(r.url())) issues.push(`gọi mạng: ${r.url()}`); });
  await page.goto(`${base}#/c/${id}`, { timeout: 120000 }); await page.addStyleTag({ content: '.p-top,.p-foot,.rail{position:static!important}' }); await page.waitForSelector('main'); await page.waitForTimeout(600);
  if (!(await page.$('.hero h1'))) throw new Error('Không mở được trang môn');
  await page.screenshot({ path: join(shots, `${name}-0-mon.png`), fullPage: true });
  const parts = await page.evaluate(() => [...new Set([...document.querySelectorAll('.cards a')].map((a) => a.hash.split('/')[3]))]).then((x) => x.filter((m) => (!onlyCh.length || onlyCh.includes(m)) && share(+m)));
  const routes = [];
  for (const m of parts) { await page.evaluate((h) => { location.hash = h; }, `/c/${id}/${m}/1`); await page.waitForTimeout(60); routes.push(...await page.evaluate(() => [...document.querySelectorAll('.segs a')].map((a) => a.hash.slice(1)))); }
  for (const r of [...routes, `/c/${id}/exam`]) {
    await page.evaluate((h) => { location.hash = h; }, r); await page.waitForTimeout(50);
    issues.push(...await page.evaluate(async ({ r, deep }) => {
      const out = [], tag = r.split('/').slice(3).join('/'), sleep = (ms) => new Promise((k) => setTimeout(k, ms));
      const setV = (el, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, String(v)); el.dispatchEvent(new Event('input', { bubbles: true })); };
      const look = (at) => {
        if (document.documentElement.scrollWidth > innerWidth + 1) out.push(`${tag}${at} tràn ngang ${document.documentElement.scrollWidth}px`);
        const w = document.body.innerText.match(/.{0,25}(NaN|Infinity|undefined|\*\*|\\frac).{0,25}/); if (w) out.push(`${tag}${at} chữ hỏng: ${w[0]}`);
        for (const e of document.querySelectorAll('.formula')) if (e.scrollWidth > e.clientWidth + 1) out.push(`${tag}${at} công thức bị cắt ${e.scrollWidth - e.clientWidth}px: ${e.textContent.slice(0, 40)}`);
        if (document.querySelector('.temml-error')) out.push(`${tag} LaTeX hỏng`);
        for (const svg of document.querySelectorAll('.plot svg,.pic svg')) {
          const vb = svg.viewBox.baseVal;
          const L = [...svg.querySelectorAll('text')].filter((t) => t.style.visibility !== 'hidden' && t.textContent).map((t) => { const b = t.getBBox(), d = parseFloat((t.style.transform.match(/-?[\d.]+/) || [0])[0]); return [t.textContent, { x: b.x, y: b.y + d, w: b.width, h: b.height }, t.matches('.tick')]; });
          for (const [n, b] of L) if (b.x < -2 || b.x + b.w > vb.width + 2 || b.y < -3 || b.y + b.h > vb.height + 3) out.push(`${tag}${at} chữ ra ngoài khung: “${n}”`);
          const M = L.filter((x) => !x[2]);
          for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) { const a = M[i][1], b = M[j][1]; if (Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) > 4 && Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) > 6) out.push(`${tag}${at} chữ đè nhau: “${M[i][0]}” × “${M[j][0]}”`); }
        }
      };
      look('');
      const lab = document.querySelector('.lab'); if (!lab) return out;
      const R = () => [...lab.querySelectorAll('input[type=range]')], first = R().map((e) => e.value);
      for (let i = 0; i < R().length; i++) { for (const f of [0, 1, 0.25, 0.75]) { const e = R()[i], lo = +e.min, hi = +e.max, st = +e.step || 1; setV(e, lo + Math.round(((hi - lo) * f) / st) * st); await sleep(6); look(` thanh ${i + 1} ở ${Math.round(f * 100)}%`); } setV(R()[i], first[i]); await sleep(4); }
      if (!deep) return out;
      // Dò thử thách: mọi tổ hợp nút chọn × lưới giá trị thanh trượt
      const left = () => [...lab.querySelectorAll('.goals li:not(.done)')].map((x) => x.textContent.trim());
      const groups = () => [...lab.querySelectorAll('.choice')];
      const combos = groups().reduce((acc, g) => acc.flatMap((a) => [...g.querySelectorAll('button')].map((_, k) => [...a, k])), [[]]).slice(0, 24);
      for (const cb of combos) {
        cb.forEach((k, g) => groups()[g]?.querySelectorAll('button')[k]?.click()); await sleep(5);
        const vals = R().map((e) => { const lo = +e.min, st = +e.step || 1, n = Math.round((+e.max - lo) / st); return Array.from({ length: n + 1 }, (_, i) => +(lo + i * st).toFixed(6)); });
        const total = vals.reduce((a, v) => a * v.length, 1), cap = Math.floor(2600 / combos.length);
        for (let k = 0; k < Math.min(total, cap) && left().length; k++) {
          let z = total <= cap ? k : Math.floor(Math.random() * total);
          vals.forEach((v, i) => { setV(R()[i], v[z % v.length]); z = Math.floor(z / v.length); }); await sleep(1);
        }
      }
      await sleep(20); left().forEach((g) => out.push(`${tag} thử thách chưa đạt được khi dò tự động: ${g}`));
      return out;
    }, { r, deep }));
    if (await page.$('.lab, .pic, .formula.math')) { await page.evaluate((h) => { location.hash = '/'; }); await page.waitForTimeout(20); await page.evaluate((h) => { location.hash = h; }, r); await page.waitForTimeout(80); await page.screenshot({ path: join(shots, `${name}-${r.split('/').slice(3).join('-')}.png`), fullPage: true }); }
  }
  await page.close();
  return { name, screens: routes.length + 2, issues: [...new Set(issues)] };
};
const res = await Promise.all([...[0, 1, 2].map((k) => run('may-tinh', 1200, 850, true, (m) => m % 3 === k)), run('dien-thoai', 375, 812, false)]);
const todo = (x) => x.includes('dò tự động');
await browser.close(); await server?.close();
for (const n of ['may-tinh', 'dien-thoai']) { const rs = res.filter((r) => r.name === n), is = [...new Set(rs.flatMap((r) => r.issues))], err = is.filter((x) => !todo(x)); console.log(`${err.length ? '✕' : '✓'} ${n}: ${rs.reduce((a, r) => a + r.screens, 0)} màn hình, ${err.length} lỗi`); err.slice(0, 60).forEach((x) => console.log('  ' + x)); is.filter(todo).forEach((x) => console.log('  [kiểm tay] ' + x)); }
console.log(`Ảnh: ${shots}`);
process.exit(res.some((r) => r.issues.some((x) => !todo(x))) ? 1 : 0);
