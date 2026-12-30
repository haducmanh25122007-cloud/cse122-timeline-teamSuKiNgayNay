import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { start, base, preparePage } from './harness.mjs';

const seed = JSON.parse(readFileSync('db.json', 'utf8'));
const { context, close } = await start();
const errors = [],
  results = [];
mkdirSync('test-results/lessons', { recursive: true });
try {
  for (const width of [1440, 768, 390])
    for (const theme of ['light', 'dark']) {
      const ctx = await context();
      const page = await preparePage(ctx, { width, height: 960, theme, uid: 'u1' });
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text());
      });
      page.on('response', (r) => {
        if (r.status() >= 400) errors.push(r.status() + ' ' + r.url());
      });
      await page.goto(base + 'pages/student-timeline.html?view=lessons');
      await page.waitForSelector('#lesson-title');
      for (const grade of [10, 11, 12]) {
        await page.selectOption('#lesson-grade', String(grade));
        const lessons = seed.lessons.filter((l) => l.grade === grade);
        assert.equal(await page.locator('[data-lesson]').count(), lessons.length);
        for (const book of ['KNTT', 'CTST', 'CD']) {
          await page.click('[data-book="' + book + '"]');
          assert.equal(new URL(page.url()).hash, '#lesson-text');
          assert.equal(new URL(page.url()).searchParams.get('book'), book);
          assert.equal(await page.inputValue('#lesson-book'), book);
          assert.equal(await page.getAttribute('[data-book][aria-current="true"]', 'data-book'), book);
          assert.equal(await page.locator('.course-edition').count(), 1);
          assert.equal(await page.innerText('#lesson-title'), lessons[0].title);
          assert.equal(ctx.pages().length, 1);
          assert.equal(await page.locator('.course-bookmarks a').count(), 3);
        }
        await page.click('[data-turn="' + lessons[1].id + '"]');
        assert.equal(await page.innerText('#lesson-title'), lessons[1].title);
        await page.click('[data-turn="' + lessons[0].id + '"]');
        assert.equal(await page.innerText('#lesson-title'), lessons[0].title);
        await page.selectOption('#lesson-book', '');
        const chapter = seed.chapters.find((c) => c.grade === grade);
        await page.selectOption('#lesson-chapter', chapter.id);
        assert.equal(
          await page.locator('[data-lesson]').count(),
          lessons.filter((l) => l.chapterId === chapter.id).length
        );
        await page.selectOption('#lesson-chapter', '');
        const list = width === 1440 && theme === 'light' ? lessons : [lessons[0], lessons.at(-1)];
        for (const lesson of list) {
          const branch = page
            .locator('.course-branch')
            .filter({ has: page.locator('[data-lesson="' + lesson.id + '"]') });
          if ((await branch.getAttribute('open')) === null) await branch.locator('summary').click();
          await page.click('[data-lesson="' + lesson.id + '"]');
          assert.equal(await page.innerText('#lesson-title'), lesson.title);
          assert.ok(
            await page
              .locator('.course-prose')
              .innerText()
              .then((t) => t.length > 900),
            lesson.id
          );
          assert.equal(await page.locator('.course-objectives li').count(), 4);
          assert.equal(await page.locator('.course-bookmarks a').count(), 3);
          assert.equal(await page.locator('#lesson-reader a[href*="vietjack" i]').count(), 0);
          const review = page.locator('.course-review-item');
          assert.equal(await review.count(), 2, lesson.id + ': thiếu câu tự kiểm tra');
          const firstAnswer = review.first().locator('.course-review-answer');
          assert.equal(await firstAnswer.isVisible(), false, lesson.id + ': đáp án phải đóng lúc đầu');
          await review.first().locator('summary').click();
          assert.equal(await firstAnswer.isVisible(), true);
          assert.ok((await firstAnswer.innerText()).includes(lesson.review[0].answer));
          await review.first().locator('summary').press('Enter');
          assert.equal(await firstAnswer.isVisible(), false, lesson.id + ': bàn phím không đóng gợi ý');
          assert.ok(await page.locator('#lesson-references a').count(), lesson.id + ': thiếu nguồn đối chiếu');
          assert.ok(
            (await page.getAttribute('.course-actions a:first-child', 'href')).endsWith(
              'mode=lesson&lessonId=' + lesson.id
            )
          );
          assert.ok(
            (await page.locator('.course-actions a').nth(1).getAttribute('href')).endsWith(
              '?event=' + lesson.relatedEventIds[0]
            )
          );
          const inspection = await page.evaluate(async () => {
            const imgs = [...document.querySelectorAll('img')];
            await Promise.all(
              imgs.map((i) => {
                i.loading = 'eager';
                return i.decode();
              })
            );
            return {
              overflow: document.documentElement.scrollWidth > innerWidth,
              images: imgs.every((i) => i.naturalWidth > 0),
              refs: document.querySelectorAll('.course-bookmarks a').length
            };
          });
          assert.equal(inspection.overflow, false, width + '/' + lesson.id);
          assert.equal(inspection.images, true, lesson.id);
          results.push({ width, theme, grade, lessonId: lesson.id, ...inspection });
        }
        const completeId = lessons.at(-1).id;
        const before = await page.locator('#lesson-progress').evaluate(el => el.value);
        await page.click('#complete-lesson');
        await page.waitForFunction(
          (id) =>
            JSON.parse(localStorage.getItem('skn.data.v1'))
              .users.find((u) => u.id === 'u1')
              .completedLessonIds.includes(id),
          completeId
        );
        assert.equal(await page.locator('#lesson-progress').evaluate(el => el.value), before + 1);
        await page.reload();
        await page.waitForSelector('#complete-lesson[aria-pressed=true]');
        assert.equal(await page.innerText('#lesson-title'), lessons.at(-1).title);
        await page.screenshot({
          path: 'test-results/lessons/grade-' + grade + '-' + width + '-' + theme + '.jpg',
          type: 'jpeg',
          quality: 80,
          animations: 'disabled'
        });
      }
      await page.fill('#lesson-query', 'khong-co-bai-xyz');
      assert.equal(await page.locator('[data-lesson]').count(), 0);
      assert.match(await page.innerText('#lesson-reader'), /Chọn một bài học/);
      await page.fill('#lesson-query', '');
      assert.ok((await page.locator('[data-lesson]').count()) > 0);
      await ctx.close();
      console.log('Học liệu', width, theme, 'đọc, lọc và lưu tiến độ: đạt');
    }
  assert.deepEqual(errors, []);
  writeFileSync(
    'test-results/lessons.json',
    JSON.stringify({ checkedAt: new Date().toISOString(), results, errors }, null, 2)
  );
  console.log(results.length + ' lượt đọc bài, 18 lượt hoàn thành/tải lại: đạt.');
} finally {
  await close();
}
