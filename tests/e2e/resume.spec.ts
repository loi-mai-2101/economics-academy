// Rời trang rồi quay lại vẫn ở chỗ cũ.
import { expect, test } from '@playwright/test';
import { QUESTIONS, YEARS } from '../courses';

const COURSES = YEARS[0].courses;
import { fill, goto, open, scrollTo, scrollY } from './app';

const micro = COURSES.find((c) => c.id === 'micro1')!, m = micro.modules[0], numAt = m.quiz.findIndex((q) => q.kind === 'num');
const pill = '.resume a';

test('làm bài dở, đi xem lại kiến thức, quay lại đúng chỗ và còn câu trả lời', async ({ page }) => {
  await open(page, 'c/micro1/1/quiz');
  await page.locator('.q').first().locator('.opt').first().click();
  await page.locator('.q').nth(numAt).getByLabel('Đáp số').fill('12,5');
  await scrollTo(page, 700);
  await page.locator('.segs a').first().click();
  await expect(page.locator('.lesson')).toBeVisible();
  expect(await scrollY(page)).toBe(0); // trang chưa đọc thì mở ở đầu
  await expect(page.locator(pill)).toContainText('Kiểm tra chương 1 (1/');
  expect((await page.locator('.resume').boundingBox())!.height, 'nút làm tiếp gọn').toBeLessThan(75);
  await page.locator(pill).click();
  await expect.poll(() => scrollY(page)).toBe(700);
  await expect(page.locator('.q').first().locator('.why')).toBeVisible();
  await expect(page.locator('.q').nth(numAt).getByLabel('Đáp số')).toHaveValue('12,5');
  await expect(page.locator(pill)).toHaveCount(0);
});

test('tải lại trang vẫn giữ chỗ và câu trả lời', async ({ page }) => {
  await open(page, 'c/micro1/2/quiz');
  await page.locator('.q').first().locator('.opt').first().click();
  await scrollTo(page, 600);
  await page.reload();
  await expect(page.locator('.q').first().locator('.why')).toBeVisible();
  await expect.poll(() => scrollY(page)).toBe(600);
});

test('nút Back của trình duyệt cũng về chỗ cũ', async ({ page }) => {
  await open(page, 'c/micro1/3/quiz');
  await scrollTo(page, 500);
  await goto(page, 'terms'); await expect(page.locator('h1')).toHaveText('Thuật ngữ');
  await page.goBack();
  await expect(page.locator('.q').first()).toBeVisible();
  await expect.poll(() => scrollY(page)).toBe(500);
});

test('bài đọc xong bấm Tiếp thì lần sau mở từ đầu; bài đọc dở thì giữ chỗ', async ({ page }) => {
  await open(page, 'c/micro1/1/1');
  await scrollTo(page, 150);
  await goto(page, 'c/micro1/1/2'); await goto(page, 'c/micro1/1/1');
  await expect(page.locator('.lesson > h2')).toHaveText(m.lessons[0].title);
  await expect.poll(() => scrollY(page)).toBe(150);
  await page.getByRole('button', { name: /^Tiếp:/ }).click();
  await expect(page.locator('.lesson > h2')).toHaveText(m.lessons[1].title);
  await goto(page, 'c/micro1/1/1');
  await expect(page.locator('.lesson > h2')).toHaveText(m.lessons[0].title);
  await expect.poll(() => scrollY(page)).toBe(0);
});

test('làm lại từ đầu xoá câu trả lời; ẩn được nút làm tiếp', async ({ page }) => {
  await open(page, 'c/micro1/1/quiz');
  await page.locator('.q').first().locator('.opt').first().click();
  await goto(page, 'terms');
  await page.getByRole('button', { name: 'Ẩn nút làm tiếp' }).click();
  await expect(page.locator(pill)).toHaveCount(0);
  await goto(page, 'c/micro1/1/quiz');
  await page.getByRole('button', { name: 'Làm lại từ đầu' }).click();
  await expect(page.locator('.why')).toHaveCount(0);
  await expect(page.locator('.redo')).toHaveCount(0);
});

test('đang thi thoát ra vẫn giữ đề, nộp xong vẫn giữ kết quả, mỗi môn một đề', async ({ page }) => {
  await open(page, 'c/micro1/exam');
  await page.getByRole('button', { name: 'Bắt đầu thi' }).click();
  const cards = page.locator('.q'); await expect(cards.first()).toBeVisible();
  const ids: string[] = await page.evaluate(() => JSON.parse(localStorage.getItem('economics_academy_resume_v1')!).exams.micro1.ids), total = ids.length;
  await expect(cards).toHaveCount(total);
  const texts = await cards.locator('.q-text > span:last-child').allInnerTexts();
  for (const i of [0, 1]) await fill(cards.nth(i), QUESTIONS.get(ids[i])!);
  await goto(page, 'c/math/exam');
  await expect(page.getByRole('button', { name: 'Bắt đầu thi' })).toBeVisible();
  await expect(page.locator(pill)).toContainText(`Bài thi, Vi mô 1 (2/${total})`);
  await page.locator(pill).click();
  await expect(cards.locator('.q-text > span:last-child')).toHaveText(texts);
  await expect(page.locator('.foot')).toContainText(`Đã trả lời 2/${total}`);
  for (let i = 2; i < total; i++) await fill(cards.nth(i), QUESTIONS.get(ids[i])!);
  await page.getByRole('button', { name: 'Nộp bài' }).click();
  await expect(page.locator('h1')).toHaveText(`${total}/${total} câu đúng`);
  await goto(page, 'c/micro1/1/1'); await expect(page.locator('.lesson')).toBeVisible(); await expect(page.locator(pill)).toHaveCount(0);
  await goto(page, 'c/micro1/exam'); await expect(page.locator('h1')).toHaveText(`${total}/${total} câu đúng`);
});

test('lượt ôn dở giữ nguyên danh sách câu', async ({ page }) => {
  await page.addInitScript((ids) => { if (!localStorage.getItem('economics_academy_v1')) localStorage.setItem('economics_academy_v1', JSON.stringify({ answers: Object.fromEntries(ids.map((id) => [id, { ok: true, tries: 1, box: 1, due: '2020-01-01' }])), lessons: {}, days: [] })); }, m.quiz.slice(0, 4).map((q) => q.id));
  await open(page, 'review');
  await expect(page.locator('.q')).toHaveCount(4);
  await fill(page.locator('.q').first(), m.quiz[0]);
  if (m.quiz[0].kind !== 'mcq') await page.locator('.q').first().getByRole('button', { name: 'Kiểm tra' }).click();
  await goto(page, 'c/micro1/1/1');
  await expect(page.locator(pill)).toContainText('Ôn tập (1/4)');
  await page.locator(pill).click();
  await expect(page.locator('.q')).toHaveCount(4);
  await expect(page.locator('.q').first()).toHaveClass(/is-ok/);
});

test('đồ thị, thử thách, lời giải từng bước và ô tìm kiếm còn nguyên sau khi tải lại', async ({ page }) => {
  const find = (t: 'lab' | 'steps') => { for (const c of COURSES) for (const x of c.modules) { const i = x.lessons.findIndex((l) => l.blocks.some((b) => b.t === t)); if (i >= 0) return `c/${c.id}/${x.id}/${i + 1}`; } throw new Error(t); };
  await open(page, find('lab'));
  const slider = page.locator('.slider input').first(); await slider.press('End'); const v = await slider.inputValue();
  await page.waitForTimeout(200); const goals = await page.locator('.goals li.done').count(); // thử thách đánh dấu sau một nhịp vẽ
  await goto(page, find('steps')); await page.locator('.worked .btn').first().click();
  await expect(page.locator('.worked').first().locator('li')).toHaveCount(2);
  await goto(page, 'terms'); await page.getByLabel('Tìm thuật ngữ').fill('chi phí'); await page.waitForTimeout(400);
  await page.reload(); await expect(page.getByLabel('Tìm thuật ngữ')).toHaveValue('chi phí');
  await goto(page, find('steps')); await expect(page.locator('.worked').first().locator('li')).toHaveCount(2);
  await goto(page, find('lab')); await expect(slider).toHaveValue(v); await expect(page.locator('.goals li.done')).toHaveCount(goals);
});

test('địa chỉ và tiến độ của bản một môn vẫn dùng được', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('economics_academy_v1', JSON.stringify({ answers: {}, lessons: { '1-1': true }, days: [], exam: { score: 25, total: 30, date: '2026-12-28' } })));
  await open(page, 'm/1/2');
  await expect(page.locator('.lesson > h2')).toHaveText(m.lessons[1].title);
  await expect(page.locator('.segs a').first()).toHaveClass(/done/);
  await goto(page, 'c/micro1'); await expect(page.locator('.hero-act')).toContainText('25/30');
});

test('trang năm 2 cũng nhớ chỗ, và không lẫn với năm 1', async ({ page }) => {
  await open(page, 'c/micro1/1/quiz');
  await page.locator('.q').first().locator('.opt').first().click(); await goto(page, 'terms');
  await expect(page.locator(pill)).toContainText('Kiểm tra chương 1');
  await open(page, 'c/micro2/1/quiz', 2);
  await page.locator('.q').first().locator('.opt').first().click(); await scrollTo(page, 600);
  await goto(page, 'c/micro2/1/1'); await expect(page.locator(pill)).toContainText('Kiểm tra chương 1 (1/');
  await page.locator(pill).click(); await expect.poll(() => scrollY(page)).toBe(600);
  const keys = await page.evaluate(() => Object.keys(localStorage).sort());
  expect(keys).toEqual(['economics_academy_nam2_resume_v1', 'economics_academy_nam2_v1', 'economics_academy_resume_v1', 'economics_academy_v1']);
});
