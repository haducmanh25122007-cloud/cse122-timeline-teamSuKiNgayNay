import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { parseMilestoneDate, compareMilestones, milestoneDate } from '../js/modules/dates.js';
import { start, base, preparePage } from './harness.mjs';

// Kiểm tra lịch bằng số học: không để Date.parse biến năm sớm thành thế kỉ khác.
for (const value of ['-3000', '-221', '1', '200', '800', '0099-02-28', '2000-02-29', '1954-05', '1954-05-07'])
  assert.ok(parseMilestoneDate(value), 'Mốc hợp lệ: ' + value);
for (const value of ['0', '-0', '0000', '-221-01', '1900-02-29', '2025-02-29', '2000-02-30', '2025-04-31', '2025-00', '2025-13', '2025-01-00', '2025-1-01', 'ngày 1954'])
  assert.equal(parseMilestoneDate(value), null, 'Mốc không hợp lệ: ' + value);
assert.equal(parseMilestoneDate('-221').year, -221);
assert.equal(parseMilestoneDate('0099-02-28').year, 99);
const chronology = ['-3000', '-447', '-221', '1', '0099-02-28', '200', '800', '1070', '1954', '1954-01', '1954-01-01', '1954-05', '1954-05-07', '2000-02-29'];
assert.deepEqual([...chronology].reverse().sort(compareMilestones), chronology);
assert.equal(compareMilestones('0099-02-28', '99-02-28'), 0);
assert.ok(compareMilestones('-3000', '-447') < 0);
assert.ok(compareMilestones('-447', '1450') < 0);
assert.ok(compareMilestones('800', '1070') < 0);
assert.ok(compareMilestones('1954-05-07', '1954-05-08') < 0);
assert.ok(compareMilestones('1954-05-07', '1954-06') < 0);
assert.deepEqual(['invalid', '800', undefined, '-221'].sort(compareMilestones), ['-221', '800', 'invalid', undefined]);
assert.equal(milestoneDate('-3000'), '3000 TCN');

const seed = JSON.parse(readFileSync('db.json', 'utf8'));
const ancient = seed.events.find(row => row.year < 0);
const early = seed.events.find(row => row.year > 0 && row.year < 1000);
const period = seed.periods.find(row => row.start < 0);
assert.ok(ancient && early && period);
for (const event of seed.events) {
  assert.equal(parseMilestoneDate(event.date)?.year, event.year, event.id);
  const scope = seed.periods.find(row => row.id === event.periodId);
  assert.ok(compareMilestones(String(scope.start), event.date) <= 0, event.id + ': trước phạm vi');
  // Khoảng năm kết thúc bao gồm mọi ngày/tháng trong năm đó.
  assert.ok(compareMilestones(String(event.year), String(scope.end)) <= 0, event.id + ': sau phạm vi');
}
const { context, close, browser, target } = await start();
const errors = [], checks = [];
try {
  const ctx = await context();
  const page = await preparePage(ctx, { width: 1440, height: 960, theme: 'light', uid: 'u2' });
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) errors.push(response.status() + ' ' + response.url()); });
  await page.goto(base + 'pages/teacher-event-manage.html');
  await page.waitForSelector('[data-edit="' + ancient.id + '"]');
  assert.equal(await page.locator('tr').filter({ has: page.locator('[data-edit="' + ancient.id + '"]') }).locator('td').first().innerText(), milestoneDate(ancient.date));
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem('skn.data.v1')));
  const submit = () => page.click('dialog[open] .record-form button[type=submit]');
  const openEvent = async row => {
    await page.fill('#search', row.title);
    await page.click('[data-edit="' + row.id + '"]');
    await page.waitForSelector('dialog[open] #date');
  };

  await openEvent(ancient);
  for (const invalid of ['0', '1900-02-29', '2025-04-31']) {
    await page.fill('dialog #date', invalid);
    await submit();
    await page.waitForSelector('dialog .error-text:not(:empty)');
    assert.equal((await saved()).events.find(row => row.id === ancient.id).date, ancient.date);
  }
  await page.fill('dialog #date', ancient.date);
  await page.fill('dialog #summary', ancient.summary + ' Kiểm tra lưu mốc TCN.');
  await submit();
  await page.waitForSelector('dialog[open]', { state: 'detached' });
  let row = (await saved()).events.find(row => row.id === ancient.id);
  assert.equal(row.date, ancient.date);
  assert.equal(row.year, ancient.year);
  assert.equal(row.summary, ancient.summary + ' Kiểm tra lưu mốc TCN.');
  checks.push('Sửa và lưu sự kiện TCN; từ chối năm 0 và ngày không tồn tại');

  await openEvent(early);
  await submit();
  await page.waitForSelector('dialog[open]', { state: 'detached' });
  row = (await saved()).events.find(row => row.id === early.id);
  assert.equal(row.date, early.date);
  assert.equal(row.year, early.year);
  checks.push('Lưu sự kiện có năm sau Công nguyên dưới 1000');

  await page.click('[data-panel=periods]');
  await page.click('[data-period-edit="' + period.id + '"]');
  assert.equal(await page.inputValue('dialog #start'), String(period.start));
  assert.equal(await page.locator('dialog #start').evaluate(input => input.validity.valid), true);
  await page.fill('dialog #start', '0');
  await submit();
  await page.waitForSelector('dialog .error-text:not(:empty)');
  assert.match(await page.innerText('dialog .error-text'), /khác 0/);
  await page.fill('dialog #start', String(period.end + 1));
  await submit();
  await page.waitForFunction(() => document.querySelector('dialog .error-text')?.textContent.includes('Năm kết thúc'));
  await page.fill('dialog #start', String(period.start));
  await page.fill('dialog #description', period.description + ' Kiểm tra giai đoạn TCN.');
  await submit();
  await page.waitForSelector('dialog[open]', { state: 'detached' });
  row = (await saved()).periods.find(row => row.id === period.id);
  assert.equal(row.start, period.start);
  assert.equal(row.end, period.end);
  assert.equal(row.description, period.description + ' Kiểm tra giai đoạn TCN.');
  assert.ok((await page.innerText('#period-table')).includes(Math.abs(period.start) + ' TCN'));
  checks.push('Sửa giai đoạn TCN; từ chối năm 0 và khoảng năm đảo ngược');

  await page.reload();
  await page.waitForSelector('[data-panel=periods]');
  const reloaded = await saved();
  assert.equal(reloaded.events.find(row => row.id === ancient.id).year, ancient.year);
  assert.equal(reloaded.periods.find(row => row.id === period.id).start, period.start);
  checks.push('Giữ năm sự kiện và giai đoạn TCN sau tải lại');
  assert.deepEqual(errors, []);
  await ctx.close();
  console.log(checks.length + ' kiểm tra biên tập mốc lịch sử đạt.');
} finally {
  mkdirSync('test-results', { recursive: true });
  writeFileSync('test-results/historical-editing.json', JSON.stringify({ checkedAt: new Date().toISOString(), browser: browser.version(), target, checks, errors }, null, 2));
  await close();
}
