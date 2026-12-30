import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { db } from '../js/api.js';
import { selectQuestions, resultBreakdown } from '../js/modules/curriculum.js';
import { grade, score, full } from '../js/modules/scoring.js';

Object.assign(db, JSON.parse(readFileSync('db.json', 'utf8')));
const bank = db.quizQuestions.filter((q) => q.status === 'active');
for (const lesson of db.lessons) {
  const rows = selectQuestions(bank, {
    level: 'lesson',
    grade: lesson.grade,
    chapterId: lesson.chapterId,
    lessonId: lesson.id
  });
  assert.ok(rows.length >= 4, 'Thiếu đề bài ' + lesson.id);
  assert.ok(rows.every((q) => q.lessonId === lesson.id && q.grade === lesson.grade));
  assert.equal(new Set(rows.map((q) => q.difficulty)).size, 3, lesson.id + ': thiếu mức độ');
  assert.equal(grade(rows, Object.fromEntries(rows.map((q) => [q.id, q.answer]))), 10);
  assert.equal(grade(rows, {}), 0);
}
for (const chapter of db.chapters) {
  const rows = selectQuestions(bank, {
    level: 'chapter',
    grade: chapter.grade,
    chapterId: chapter.id
  });
  const expected = db.lessons
    .filter((l) => l.chapterId === chapter.id)
    .map((l) => l.id)
    .sort();
  assert.deepEqual(
    [...new Set(rows.map((q) => q.lessonId))].sort(),
    expected,
    'Phạm vi chương ' + chapter.id
  );
}
for (const number of [10, 11, 12]) {
  const rows = selectQuestions(bank, { level: 'grade', grade: number });
  assert.ok(
    rows.every((q) => q.grade === number),
    'Lẫn khối ' + number
  );
  const expected = db.lessons
    .filter((l) => l.grade === number)
    .map((l) => l.id)
    .sort();
  assert.deepEqual(
    [...new Set(rows.map((q) => q.lessonId))].sort(),
    expected,
    'Bỏ sót bài của Lớp ' + number
  );
  const all = Object.fromEntries(rows.map((q) => [q.id, q.answer]));
  for (const [answers, percent] of [
    [all, 100],
    [{}, 0]
  ]) {
    const report = resultBreakdown(rows, answers, score, full);
    assert.equal(report.grades.length, 1);
    assert.equal(report.lessons.length, expected.length);
    assert.ok(
      Object.values(report)
        .flat()
        .every((row) => row.percent === percent)
    );
  }
}
console.log(
  `Đủ phạm vi ${db.lessons.length} bài, ${db.chapters.length} chương, 3 khối; ba mức độ, điểm và phân tích đúng.`
);
