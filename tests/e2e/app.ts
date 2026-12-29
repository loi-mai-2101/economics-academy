import { expect, type Locator, type Page } from '@playwright/test';
import { shuffle } from '../../src/engine/grade';
import type { Question } from '../../src/types';

export const pageUrl = (year = 1) => new URL(`../../dist-site/${year > 1 ? `nam-${year}/` : ''}index.html`, import.meta.url).href;
/** Mở app ở một trang và gom lỗi của trình duyệt. */
export async function open(page: Page, route = '', year = 1) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(`${pageUrl(year)}#/${route}`); await expect(page.locator('main')).toBeVisible();
  return errors;
}
export const goto = (page: Page, route: string) => page.evaluate((r) => { location.hash = `#/${r}`; }, route);
export const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
export async function scrollTo(page: Page, y: number) {
  await page.evaluate((v) => window.scrollTo(0, v), y); await expect.poll(() => scrollY(page)).toBe(y);
  await page.waitForTimeout(400); // chờ ghi xuống bộ nhớ trình duyệt
}

const DIR = { up: '▲ Tăng', same: '= Không đổi', down: '▼ Giảm' };
/** Điền đáp án đúng của một câu (lần làm đầu). Loại câu hỏi mới phải thêm cách trả lời ở đây. */
export async function fill(card: Locator, q: Question) {
  // Phương án có thể là công thức nên tìm theo vị trí, xáo giống hệt app.
  const pick = async (right: string[], wrong: string[]) => { const order = shuffle([...right, ...wrong], `${q.id}0`); for (const o of right) await card.locator('.opt').nth(order.indexOf(o)).click(); };
  switch (q.kind) {
    case 'mcq': return pick([q.right], q.wrong);
    case 'multi': return pick(q.right, q.wrong);
    case 'num': return card.getByLabel('Đáp số').fill(String(q.answer));
    case 'dir': for (const [i, [, d]] of q.rows.entries()) await card.locator('.dir').nth(i).getByRole('button', { name: DIR[d] }).click(); return;
    default: throw new Error(`Chưa có test cho loại câu hỏi ${(q satisfies never as Question).kind}`);
  }
}
