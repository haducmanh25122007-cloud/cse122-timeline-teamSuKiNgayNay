import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { start, base, preparePage } from './harness.mjs';
import { grade } from '../js/modules/scoring.js';

const seed = JSON.parse(readFileSync('db.json', 'utf8'));
const { context, close, browser, target } = await start();
const errors = [];
const results = [];
let attempts = 0;
let currentCase = '';
try {
  for (const width of [1440, 768, 390])
    for (const theme of ['light', 'dark']) {
      const ctx = await context();
      const page = await preparePage(ctx, { width, height: 960, theme, uid: 'u1' });
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });
      page.on('response', (res) => {
        if (res.status() >= 400) errors.push(res.status() + ' ' + res.url());
      });
      const cases = [
        ...[10, 11, 12].map((n) => ({
          mode: 'lesson',
          lesson: seed.lessons.find((l) => l.grade === n)
        })),
        { mode: 'chapter', number: 11 },
        ...[10, 11, 12].map((number) => ({ mode: 'grade', number })),
        { mode: 'exam', kind: 'official' },
        { mode: 'exam', kind: 'curriculum' }
      ];
      for (const test of cases) {
        currentCase = [width, theme, test.mode, test.number || test.lesson?.id || test.kind].join(
          ' · '
        );
        const query = new URLSearchParams({ mode: test.mode });
        if (test.lesson) query.set('lessonId', test.lesson.id);
        if (test.number) query.set('grade', test.number);
        await page.goto(base + 'pages/student-quiz.html?' + query);
        await page
          .waitForSelector(test.mode === 'exam' ? '#begin' : '#start-scope')
          .catch(async (error) => {
            throw new Error(
              currentCase +
                ': ' +
                error.message +
                '\n' +
                (await page.locator('main').innerText()).slice(0, 2500)
            );
          });
        if (test.lesson) assert.equal(await page.inputValue('#quiz-lesson'), test.lesson.id);
        if (test.kind) await page.selectOption('#exam-kind', test.kind);
        await page.click(test.mode === 'exam' ? '#begin' : '#start-scope');
        await page.waitForSelector('#numbers');
        const attempt = await page.evaluate(() =>
          JSON.parse(localStorage.getItem('skn.attempt.u1'))
        );
        assert.equal(attempt.mode, test.mode);
        const questions = attempt.ids.map((id) => seed.quizQuestions.find((q) => q.id === id));
        if (test.lesson) assert.ok(questions.every((q) => q.lessonId === test.lesson.id));
        if (test.number) assert.ok(questions.every((q) => q.grade === test.number));
        if (test.mode === 'chapter')
          assert.equal(new Set(questions.map((q) => q.chapterId)).size, 1);
        if (test.mode === 'exam') {
          assert.equal(questions.filter((q) => q.type === 'mcq').length, 24);
          assert.equal(questions.filter((q) => q.type === 'tf').length, 4);
          assert.ok(await page.locator('#timer').isVisible());
        }
        const answers = {};
        for (const index of [...new Set([0, questions.length - 1])]) {
          await page.click('[data-idx="' + index + '"]');
          const q = questions[index];
          if (q.type === 'mcq') await page.check('#question input[value="' + q.answer + '"]');
          else
            for (const [i, a] of q.answer.entries())
              await page.check('[data-answer="' + i + '"][value="' + Number(a) + '"]');
          answers[q.id] = q.answer;
        }
        await page.click('aside [data-finish]');
        await page.click('#yes');
        await page.waitForSelector('.review-row');
        assert.match(
          await page.innerText('h1'),
          new RegExp(' ' + String(grade(questions, answers)).replace('.', '\\.') + '/10')
        );
        const result = await page.evaluate(() =>
          JSON.parse(localStorage.getItem('skn.data.v1')).quizResults.at(-1)
        );
        assert.equal(result.mode, test.mode);
        assert.ok(
          result.breakdown.grades.length &&
            result.breakdown.chapters.length &&
            result.breakdown.lessons.length
        );
        const measure = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth > innerWidth,
          images: [...document.images].every((i) => i.complete && i.naturalWidth > 0)
        }));
        assert.equal(
          measure.overflow,
          false,
          width + ' ' + theme + ' ' + test.mode + ': tràn ngang'
        );
        assert.equal(measure.images, true);
        attempts++;
        results.push({
          width,
          theme,
          mode: test.mode,
          grade: test.number || test.lesson?.grade || 12,
          lessonId: test.lesson?.id || null,
          exam: test.kind || null,
          questions: questions.length,
          score: result.score,
          checks: ['scope', 'submission', 'score', 'history', 'breakdown', 'no-overflow', 'images'],
          passed: true
        });
      }
      console.log('✓ Quiz 4 cấp, đủ khối, hai đề ·', width, theme);
      await ctx.close();
    }
  assert.deepEqual(errors, []);
  console.log(attempts, 'lượt nộp qua trình duyệt; điểm, phạm vi, ảnh và bố cục hợp lệ.');
} catch (error) {
  errors.push(currentCase + ': ' + error.message);
  throw error;
} finally {
  mkdirSync('test-results', { recursive: true });
  writeFileSync(
    'test-results/quiz-levels.json',
    JSON.stringify(
      {
        checkedAt: new Date().toISOString(),
        browser: browser.version(),
        base,
        target,
        attempts,
        problems: errors,
        results
      },
      null,
      2
    )
  );
  await close();
}
