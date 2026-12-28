// Danh sách test sinh từ nội dung: thêm chương, bài hay câu hỏi là tự có test mới.
import { expect, test } from '@playwright/test';
import { MODULES } from '../../src/content';
import { fill, goto, open } from './app';

test('trang chính có đủ các chương', async ({ page }) => {
  const errors = await open(page);
  for (const m of MODULES) await expect(page.locator('.cards b').filter({ hasText: `${m.id}. ${m.title}` })).toHaveCount(1);
  for (const r of ['review', 'exam', 'terms', 'roadmap']) { await goto(page, r); await expect(page.locator('h1')).toBeVisible(); }
  expect(errors).toEqual([]);
});

for (const m of MODULES) {
  test(`chương ${m.id}: các bài hiện đủ, không tràn ngang`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const errors = await open(page, `m/${m.id}/1`);
    for (const [i, l] of m.lessons.entries()) {
      await goto(page, `m/${m.id}/${i + 1}`);
      await expect(page.locator('.lesson > h2')).toHaveText(l.title);
      const head = 2 + await page.locator('.lesson > .symbols').count();
      await expect(page.locator('.lesson > *')).toHaveCount(head + l.blocks.length);
      await expect(page.locator('.lab')).toHaveCount(l.blocks.filter((b) => b.t === 'lab').length);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `bài ${i + 1} tràn ngang`).toBeLessThanOrEqual(0);
      await expect(page.locator('main')).not.toContainText(/NaN|undefined|\*\*/);
    }
    expect(errors).toEqual([]);
  });
  for (const [step, qs] of [['quiz', m.quiz], ['case', m.study.steps]] as const) {
    test(`chương ${m.id}: trả lời đúng hết phần ${step === 'quiz' ? 'kiểm tra' : 'tình huống'}`, async ({ page }) => {
      const errors = await open(page, `m/${m.id}/${step}`);
      await expect(page.locator('.q')).toHaveCount(qs.length);
      for (const [i, q] of qs.entries()) {
        const card = page.locator('.q').nth(i);
        await fill(card, q);
        if (q.kind !== 'mcq') await card.getByRole('button', { name: 'Kiểm tra' }).click();
        await expect(card, q.id).toHaveClass(/is-ok/);
      }
      await expect(page.locator(`.segs a[aria-current]`)).toHaveClass(/done/);
      expect(errors).toEqual([]);
    });
  }
}
