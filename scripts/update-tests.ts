// Cập nhật sổ nội dung sau khi đã soát. Chạy: npm run test:update (thêm `-- --force` nếu cố ý đổi mã).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { buildLock, diffLock, report, type Lock } from '../tests/lock';

const file = new URL('../tests/content.lock.json', import.meta.url), now = buildLock();
const old: Lock = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}, d = diffLock(old, now);
console.log(report(d) || 'Nội dung khớp sổ, không có gì để cập nhật.');
if (d.moved.length && !process.argv.includes('--force')) {
  console.error('\nCHƯA GHI: có câu hoặc bài bị đổi mã, tiến độ người học đã lưu sẽ lệch.\nThêm câu hoặc bài mới vào CUỐI danh sách. Nếu cố ý: npm run test:update -- --force');
  process.exit(1);
}
writeFileSync(file, JSON.stringify(now, null, 1) + '\n');
