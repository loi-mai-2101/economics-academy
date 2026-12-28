import { expect, type Locator, type Page } from '@playwright/test';
import type { Question } from '../../src/types';

const APP = new URL('../../dist-single/index.html', import.meta.url).href;
/** Mở app ở một trang và gom lỗi của trình duyệt. */
export async function open(page: Page, route = '') {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(`${APP}#/${route}`); await expect(page.locator('main')).toBeVisible();
  return errors;
}
export const goto = (page: Page, route: string) => page.evaluate((r) => { location.hash = `#/${r}`; }, route);
export const scrollY = (page: Page) => page.evaluate(() => Math.round(window.scrollY));
export async function scrollTo(page: Page, y: number) {
  await page.evaluate((v) => window.scrollTo(0, v), y); await expect.poll(() => scrollY(page)).toBe(y);
  await page.waitForTimeout(400); // chờ ghi xuống bộ nhớ trình duyệt
}

const DIR = { up: '▲ Tăng', same: '= Không đổi', down: '▼ Giảm' };
/** Điền đáp án đúng của một câu. Loại câu hỏi mới phải thêm cách trả lời ở đây. */
export async function fill(card: Locator, q: Question) {
  const opt = (o: string) => card.locator('.opt').filter({ hasText: o }).and(card.getByRole('button', { name: o, exact: true }));
  switch (q.kind) {
    case 'mcq': return opt(q.right).click();
    case 'multi': for (const o of q.right) await opt(o).click(); return;
    case 'num': return card.getByLabel('Đáp số').fill(String(q.answer).replace('.', ','));
    case 'dir': for (const [k, d] of q.rows) await card.getByRole('group', { name: k, exact: true }).getByRole('button', { name: DIR[d] }).click(); return;
    default: throw new Error(`Chưa có test cho loại câu hỏi ${(q satisfies never as Question).kind}`);
  }
}
