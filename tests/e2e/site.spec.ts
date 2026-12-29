// Các trang dựng sẵn đặt cạnh trang chính (docs/nam-2…): chưa có mã nguồn nên dò qua giao diện.
import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { ROADMAP } from '../../src/roadmap';
import { goto, open } from './app';

for (const s of ROADMAP) {
  if (!s.site) continue;
  const dir = new URL(`../../docs/${s.site}`, import.meta.url), app = new URL('index.html', dir).href, readme = readFileSync(new URL('README.md', dir), 'utf8');
  for (const c of s.courses) {
    test(`${s.site} ${c.id}: lối vào từ trang chính mở đúng môn`, async ({ page }) => {
      await open(page);
      const href = await page.locator('.cards a').filter({ has: page.getByText(c.title, { exact: true }) }).getAttribute('href');
      const [file, route] = new URL(href!, new URL('../../docs/', import.meta.url)).href.split('#/');
      const errors = await open(page, route, file);
      await expect(page.locator('h1')).toHaveText(c.title); expect(errors).toEqual([]);
    });
    test(`${s.site} ${c.id}: mọi bài mở được, đủ số lượng như README`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize({ width: 390, height: 844 });
      const errors = await open(page, `c/${c.id}`, app);
      const [modules, lessons, questions, labs] = readme.split('\n').find((l) => l.startsWith(`| ${c.title} |`))!.split('|').slice(2, 6).map(Number);
      const count = { lessons: 0, questions: 0, labs: 0 };
      await expect(page.locator('.cards > li')).toHaveCount(modules);
      for (let m = 1; m <= modules; m++) {
        await goto(page, `c/${c.id}/${m}/1`); await expect(page.locator('.p-mid > b')).toContainText(`${m}. `);
        const steps = await page.locator('.segs a').evaluateAll((a) => a.map((x) => x.getAttribute('href')!.split('/').pop()!));
        for (const step of steps) {
          await goto(page, `c/${c.id}/${m}/${step}`);
          await expect(page.locator(`.segs a[aria-current][href$="/${m}/${step}"]`)).toHaveCount(1);
          const at = `${c.id} ${m}/${step}`, qs = step === 'quiz' || step === 'case';
          await expect(page.locator(qs ? '.q' : '.lesson > h2').first(), at).toBeVisible();
          if (qs) count.questions += await page.locator('.q').count(); else { count.lessons++; count.labs += await page.locator('.lab').count(); }
          await expect(page.locator('.temml-error'), at).toHaveCount(0);
          expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${at} tràn ngang`).toBeLessThanOrEqual(0);
          await expect(page.locator('main'), at).not.toContainText(/NaN|undefined|\*\*/);
        }
      }
      expect(count).toEqual({ lessons, questions, labs }); expect(errors).toEqual([]);
    });
  }
}
