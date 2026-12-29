// Danh sách test sinh từ nội dung: thêm môn, chương, bài hay câu hỏi là tự có test mới.
import { expect, test, type Page } from '@playwright/test';
import { YEARS } from '../courses';
import { fill, goto, open } from './app';

const sliders = (page: Page) => page.locator('.lab .slider input').evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value));

for (const { year, courses } of YEARS) test(`trang năm ${year}: các trang chung mở được, đủ môn, sang được trang năm khác`, async ({ page }) => {
  const errors = await open(page, '', year);
  for (const c of courses) await expect(page.locator(`.cards a[href="#/c/${c.id}"]`)).toHaveCount(1);
  for (const r of ['review', 'terms', 'roadmap']) { await goto(page, r); await expect(page.locator('h1')).toBeVisible(); }
  for (const other of YEARS) if (other.year !== year) for (const c of other.courses) {
    await open(page, 'roadmap', year);
    await page.locator('.courses li').filter({ has: page.getByText(c.title, { exact: true }) }).getByRole('link').click();
    await expect(page.locator('h1')).toHaveText(c.title);
  }
  expect(errors).toEqual([]);
});

for (const { year, courses } of YEARS) for (const c of courses) {
  test(`${c.id}: trang môn có đủ chương`, async ({ page }) => {
    const errors = await open(page, `c/${c.id}`, year);
    await expect(page.locator('h1')).toHaveText(c.title);
    await expect(page.locator('.cards > li > a > b')).toHaveText(c.modules.map((m) => `${m.id}. ${m.title}`));
    expect(errors).toEqual([]);
  });
  for (const m of c.modules) {
    test(`${c.id} chương ${m.id}: các bài hiện đủ, không tràn ngang, đồ thị nhớ giá trị`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      const errors = await open(page, `c/${c.id}/${m.id}/1`, year);
      for (const [i, l] of m.lessons.entries()) {
        const route = `c/${c.id}/${m.id}/${i + 1}`, title = page.locator('.lesson > h2');
        await goto(page, route); await expect(title).toHaveText(l.title);
        const head = 2 + await page.locator('.lesson > .symbols').count();
        await expect(page.locator('.lesson > *')).toHaveCount(head + l.blocks.length);
        await expect(page.locator('.lab')).toHaveCount(l.blocks.filter((b) => b.t === 'lab').length);
        await expect(page.locator('.temml-error')).toHaveCount(0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `bài ${i + 1} tràn ngang`).toBeLessThanOrEqual(0);
        await expect(page.locator('main')).not.toContainText(/NaN|undefined|\*\*/);
        if (!l.blocks.some((b) => b.t === 'lab')) continue;
        for (const s of await page.locator('.lab .slider input').all()) await s.press('ArrowRight');
        const before = await sliders(page);
        await goto(page, 'terms'); await expect(page.locator('h1')).toHaveText('Thuật ngữ');
        await goto(page, route); await expect(title).toHaveText(l.title);
        await expect.poll(() => sliders(page), { message: `bài ${i + 1}: thanh trượt phải giữ giá trị`, timeout: 1500 }).toEqual(before);
      }
      expect(errors).toEqual([]);
    });
    for (const [step, qs] of [['quiz', m.quiz], ['case', m.study.steps]] as const) {
      test(`${c.id} chương ${m.id}: trả lời đúng hết phần ${step === 'quiz' ? 'kiểm tra' : 'tình huống'}`, async ({ page }) => {
        const errors = await open(page, `c/${c.id}/${m.id}/${step}`, year);
        await expect(page.locator('.q')).toHaveCount(qs.length);
        for (const [i, q] of qs.entries()) {
          const card = page.locator('.q').nth(i);
          await fill(card, q);
          if (q.kind !== 'mcq') await card.getByRole('button', { name: 'Kiểm tra' }).click();
          await expect(card, q.id).toHaveClass(/is-ok/);
        }
        await expect(page.locator('.segs a[aria-current]')).toHaveClass(/done/);
        expect(errors).toEqual([]);
      });
    }
  }
}
