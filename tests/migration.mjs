import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { start, base } from './harness.mjs';

const seed = JSON.parse(readFileSync('db.json', 'utf8'));
const clone = value => JSON.parse(JSON.stringify(value));
const version = readFileSync('js/api.js', 'utf8').match(/const curriculumVersion = '([^']+)'/)[1];
const { context, close, browser, target } = await start();
const problems = [], results = [];
const authored = seed.quizQuestions.find(q => q.origin === 'authored' && q.type === 'tf');
const event = seed.events[0];
const lesson = seed.lessons[0];

function fixture(kind) {
  const data = clone(seed);
  if (kind === 'legacy') {
    for (const key of ['grades', 'chapters', 'lessons']) delete data[key];
    data.periods = data.periods.filter(p => /^p[1-6]$/.test(p.id));
    data.events = data.events.filter(e => /^e\d+$/.test(e.id));
    const ids = new Set(data.events.map(e => e.id));
    data.timelines = data.timelines.filter(t => t.eventIds.every(id => ids.has(id)));
    data.quizQuestions = data.quizQuestions.filter(q => q.origin !== 'authored');
    for (const row of [...data.events, ...data.quizQuestions])
      for (const key of ['lessonId', 'lessonIds', 'chapterId', 'grade', 'difficulty', 'origin']) delete row[key];
  } else {
    const omitted = data.lessons.pop();
    data.quizQuestions = data.quizQuestions.filter(q => q.lessonId !== omitted.id);
    const stale = data.quizQuestions.find(q => q.id === authored.id);
    stale.answer = stale.answer.map(a => !a);
    stale.question = 'Nội dung biên soạn cũ cần cập nhật';
    stale.statementExplanations = Array(4).fill('Giải thích cũ');
    stale.status = 'archived';
    data.lessons[0].sections = [{title: 'Nội dung cũ', paragraphs: ['Bản học liệu cũ.']}];
  }
  data.users[0].name = 'Người học đã cá nhân hóa';
  data.users[0].learned = ['e1', 'e16'];
  data.users[0].completedLessonIds = [lesson.id];
  data.users[0].localPreference = 'Giữ thiết lập của người học';
  data.users.push({...clone(data.users[0]), id: 'u-local-migration', email: 'migration@example.test'});
  data.submissions[0].text = 'Bài tự luận đã lưu trước khi nâng cấp.';
  data.submissions.push({...clone(data.submissions[0]), id: 's-local-migration', text: 'Bài nộp do người học tạo.'});
  data.quizResults[0].localNote = 'Giữ nguyên kết quả và đáp án đã nộp';
  data.quizResults.push({...clone(data.quizResults[0]), id: 'r-local-migration', token: 'local-migration-result'});
  data.quizQuestions.push({...clone(data.quizQuestions[0]), id: 'q-local-migration', examCode: 'GV', question: 'Câu hỏi riêng do giáo viên tạo', explanation: 'Giữ nguyên lời giải của giáo viên.', status: 'active'});
  const prior = data.events.find(e => e.id === event.id);
  prior.image = 'obsolete-generated-image';
  prior.photoNote = 'Chú thích ảnh cũ';
  prior.title = 'Tiêu đề sự kiện do giáo viên sửa';
  return data;
}

try {
  for (const kind of ['legacy', 'curriculum1']) {
    const old = fixture(kind);
    const ctx = await context();
    const page = await ctx.newPage();
    page.on('pageerror', e => problems.push(kind + ': ' + e.message));
    page.on('console', msg => {if (msg.type() === 'error') problems.push(kind + ': ' + msg.text());});
    page.on('response', res => {if (res.status() >= 400) problems.push(kind + ': ' + res.status() + ' ' + res.url());});
    const draft = {token: 'kept-attempt', mode: 'practice', ids: [seed.quizQuestions[0].id], answers: {}, flags: [], index: 0, started: 1700000000000, end: null};
    await page.addInitScript(({old, kind, draft}) => {
      if (!sessionStorage.getItem('migration.fixture')) {
        localStorage.setItem('skn.data.v1', JSON.stringify(old));
        if (kind === 'curriculum1') localStorage.setItem('skn.curriculum.version', '2026-12-curriculum-1');
        localStorage.setItem('skn.book.u1', 'CTST');
        localStorage.setItem('skn.attempt.u1', JSON.stringify(draft));
        localStorage.setItem('skn.notes.u1', 'Ghi chú cá nhân được giữ nguyên');
        sessionStorage.setItem('migration.fixture', '1');
      }
      sessionStorage.setItem('skn.session', 'u1');
    }, {old, kind, draft});
    await page.goto(base + 'pages/student-dashboard.html');
    await page.waitForSelector('.kpi');
    const read = () => page.evaluate(() => ({data: JSON.parse(localStorage.getItem('skn.data.v1')), version: localStorage.getItem('skn.curriculum.version'), book: localStorage.getItem('skn.book.u1'), notes: localStorage.getItem('skn.notes.u1'), attempt: JSON.parse(localStorage.getItem('skn.attempt.u1'))}));
    const updated = await read(), data = updated.data;
    assert.equal(updated.version, version);
    for (const collection of ['users', 'quizResults', 'submissions', 'assignments', 'causalityLinks'])
      assert.deepEqual(data[collection], old[collection], kind + ': mất dữ liệu ' + collection);
    assert.equal(seed.quizResults.length, 6, 'Cần giữ sáu kết quả mẫu hiện có');
    assert.equal(data.quizResults.length, 7, 'Mất kết quả do người học tạo');
    assert.deepEqual(data.quizQuestions.find(q => q.id === 'q-local-migration'), old.quizQuestions.find(q => q.id === 'q-local-migration'));
    assert.equal(data.quizQuestions.length, seed.quizQuestions.length + 1);
    for (const key of ['grades', 'chapters', 'lessons']) assert.deepEqual(data[key], seed[key]);
    for (const question of seed.quizQuestions.filter(q => q.origin === 'authored')) {
      const actual = data.quizQuestions.find(q => q.id === question.id);
      const previous = old.quizQuestions.find(q => q.id === question.id);
      assert.deepEqual(actual, {...question, status: previous?.status ?? question.status}, question.id + ': nội dung biên soạn chưa cập nhật');
    }
    const media = data.events.find(e => e.id === event.id);
    assert.equal(media.image, event.image);
    assert.equal(media.photoNote, event.photoNote);
    assert.equal(media.title, 'Tiêu đề sự kiện do giáo viên sửa');
    const mapped = data.quizQuestions.find(q => q.id === seed.quizQuestions[0].id);
    assert.equal(mapped.lessonId, seed.quizQuestions[0].lessonId);
    assert.equal(updated.book, 'CTST');
    assert.equal(updated.notes, 'Ghi chú cá nhân được giữ nguyên');
    assert.deepEqual(updated.attempt, draft);
    await page.reload();
    await page.waitForSelector('.kpi');
    assert.deepEqual(await read(), updated, kind + ': nạp lần hai làm thay đổi dữ liệu');
    await page.goto(base + 'pages/student-timeline.html?view=lessons&lessonId=' + lesson.id);
    await page.waitForSelector('#lesson-title');
    assert.equal(await page.innerText('#lesson-title'), lesson.title);
    assert.equal(await page.locator('#complete-lesson').getAttribute('aria-pressed'), 'true');
    assert.ok(await page.locator('.course-prose').innerText());
    results.push({kind, passed: true, version, users: data.users.length, preservedResults: data.quizResults.length, preservedSubmissions: data.submissions.length, lessons: data.lessons.length, questions: data.quizQuestions.length, checks: ['progress', 'six-original-results', 'custom-result', 'custom-submission', 'custom-teacher-question', 'authored-answer-refresh', 'media-refresh', 'book-notes-attempt', 'idempotent-reload', 'read-completed-lesson']});
    await ctx.close();
    console.log('✓ Nâng cấp', kind, '→', version, 'giữ tiến độ, kết quả, bài nộp và nội dung riêng.');
  }
  assert.deepEqual(problems, []);
  console.log('2/2 hồ sơ nâng cấp qua Chrome: không lỗi JavaScript, Console hoặc HTTP.');
} catch (error) {
  problems.push(error.message);
  throw error;
} finally {
  mkdirSync('test-results', {recursive: true});
  writeFileSync('test-results/migration.json', JSON.stringify({checkedAt: new Date().toISOString(), browser: browser.version(), base, target, problems, results}, null, 2));
  await close();
}
