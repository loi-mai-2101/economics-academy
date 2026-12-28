// Rời trang rồi quay lại vẫn ở chỗ cũ.
import { expect, test } from '@playwright/test';
import { ALL_QUESTIONS, MODULES } from '../../src/content';
import { fill, goto, open, scrollTo, scrollY } from './app';

const m = MODULES[0], numAt = m.quiz.findIndex((q) => q.kind === 'num');
const pill = '.resume a';

test('làm bài dở, đi xem lại kiến thức, quay lại đúng chỗ và còn câu trả lời', async ({ page }) => {
  await open(page, 'm/1/quiz');
  await page.locator('.q').first().locator('.opt').first().click();
  await page.locator('.q').nth(numAt).getByLabel('Đáp số').fill('12,5');
  await scrollTo(page, 700);
  await page.locator('.segs a').first().click();
  await expect(page.locator('.lesson')).toBeVisible();
  expect(await scrollY(page)).toBe(0); // trang chưa đọc thì mở ở đầu
  await expect(page.locator(pill)).toContainText('Kiểm tra chương 1 (1/');
  expect((await page.locator('.resume').boundingBox())!.height, 'nút làm tiếp gọn một dòng').toBeLessThan(60);
  await page.locator(pill).click();
  await expect.poll(() => scrollY(page)).toBe(700);
  await expect(page.locator('.q').first().locator('.why')).toBeVisible();
  await expect(page.locator('.q').nth(numAt).getByLabel('Đáp số')).toHaveValue('12,5');
  await expect(page.locator(pill)).toHaveCount(0);
});

test('tải lại trang vẫn giữ chỗ và câu trả lời', async ({ page }) => {
  await open(page, 'm/2/quiz');
  await page.locator('.q').first().locator('.opt').first().click();
  await scrollTo(page, 600);
  await page.reload();
  await expect(page.locator('.q').first().locator('.why')).toBeVisible();
  await expect.poll(() => scrollY(page)).toBe(600);
});

test('nút Back của trình duyệt cũng về chỗ cũ', async ({ page }) => {
  await open(page, 'm/3/quiz');
  await scrollTo(page, 500);
  await goto(page, 'terms'); await expect(page.locator('h1')).toHaveText('Thuật ngữ');
  await page.goBack();
  await expect(page.locator('.q').first()).toBeVisible();
  await expect.poll(() => scrollY(page)).toBe(500);
});

test('bài đọc xong bấm Tiếp thì lần sau mở từ đầu; bài đọc dở thì giữ chỗ', async ({ page }) => {
  await open(page, 'm/1/1');
  await scrollTo(page, 150);
  await goto(page, 'm/1/2'); await goto(page, 'm/1/1');
  await expect(page.locator('.lesson > h2')).toHaveText(m.lessons[0].title);
  await expect.poll(() => scrollY(page)).toBe(150);
  await page.getByRole('button', { name: /^Tiếp:/ }).click();
  await expect(page.locator('.lesson > h2')).toHaveText(m.lessons[1].title);
  await goto(page, 'm/1/1');
  await expect(page.locator('.lesson > h2')).toHaveText(m.lessons[0].title);
  await expect.poll(() => scrollY(page)).toBe(0);
});

test('làm lại từ đầu xoá câu trả lời; ẩn được nút làm tiếp', async ({ page }) => {
  await open(page, 'm/1/quiz');
  await page.locator('.q').first().locator('.opt').first().click();
  await goto(page, 'terms');
  await page.getByRole('button', { name: 'Ẩn nút làm tiếp' }).click();
  await expect(page.locator(pill)).toHaveCount(0);
  await goto(page, 'm/1/quiz');
  await page.getByRole('button', { name: 'Làm lại từ đầu' }).click();
  await expect(page.locator('.why')).toHaveCount(0);
  await expect(page.locator('.redo')).toHaveCount(0);
});

test('đang thi thoát ra vẫn giữ đề, nộp xong vẫn giữ kết quả', async ({ page }) => {
  await open(page, 'exam');
  await page.getByRole('button', { name: 'Bắt đầu thi' }).click();
  const cards = page.locator('.q'); await expect(cards.first()).toBeVisible();
  const texts = await cards.locator('.q-text > span:last-child').allInnerTexts();
  const total = MODULES.length * 2; expect(texts).toHaveLength(total);
  const find = (t: string) => [...ALL_QUESTIONS.values()].find((e) => t.replace(' Chọn mọi đáp án đúng.', '').trim() === e.q.q.replaceAll('**', ''))!.q;
  await fill(cards.nth(0), find(texts[0])); await fill(cards.nth(1), find(texts[1]));
  await goto(page, 'm/1/1');
  await expect(page.locator(pill)).toContainText(`Bài thi (2/${total})`);
  await page.locator(pill).click();
  await expect(cards.locator('.q-text > span:last-child')).toHaveText(texts);
  await expect(page.locator('.foot')).toContainText(`Đã trả lời 2/${total}`);
  for (let i = 2; i < total; i++) await fill(cards.nth(i), find(texts[i]));
  await page.getByRole('button', { name: 'Nộp bài' }).click();
  await expect(page.locator('h1')).toHaveText(`${total}/${total} câu đúng`);
  await goto(page, 'm/1/1'); await expect(page.locator(pill)).toHaveCount(0);
  await goto(page, 'exam'); await expect(page.locator('h1')).toHaveText(`${total}/${total} câu đúng`);
});

test('lượt ôn dở giữ nguyên danh sách câu', async ({ page }) => {
  await page.addInitScript((ids) => { if (!localStorage.getItem('economics_academy_v1')) localStorage.setItem('economics_academy_v1', JSON.stringify({ answers: Object.fromEntries(ids.map((id) => [id, { ok: true, tries: 1, box: 1, due: '2020-01-01' }])), lessons: {}, days: [] })); }, m.quiz.slice(0, 4).map((q) => q.id));
  await open(page, 'review');
  await expect(page.locator('.q')).toHaveCount(4);
  await fill(page.locator('.q').first(), m.quiz[0]);
  if (m.quiz[0].kind !== 'mcq') await page.locator('.q').first().getByRole('button', { name: 'Kiểm tra' }).click();
  await goto(page, 'm/1/1');
  await expect(page.locator(pill)).toContainText('Ôn tập (1/4)');
  await page.locator(pill).click();
  await expect(page.locator('.q')).toHaveCount(4);
  await expect(page.locator('.q').first()).toHaveClass(/is-ok/);
});

test('đồ thị kéo thử và ô tìm thuật ngữ giữ giá trị khi chuyển trang', async ({ page }) => {
  const mod = MODULES.find((x) => x.lessons.some((l) => l.blocks.some((b) => b.t === 'lab' && b.id === 'market')))!;
  const lesson = mod.lessons.findIndex((l) => l.blocks.some((b) => b.t === 'lab' && b.id === 'market')) + 1;
  await open(page, `m/${mod.id}/${lesson}`);
  const slider = page.locator('.slider input').first();
  await slider.press('ArrowRight'); const v = await slider.inputValue(); expect(v).not.toBe('0');
  await goto(page, 'terms'); await page.getByLabel('Tìm thuật ngữ').fill('chi phí');
  await goto(page, `m/${mod.id}/${lesson}`); await expect(slider).toHaveValue(v);
  await goto(page, 'terms'); await expect(page.getByLabel('Tìm thuật ngữ')).toHaveValue('chi phí');
});
