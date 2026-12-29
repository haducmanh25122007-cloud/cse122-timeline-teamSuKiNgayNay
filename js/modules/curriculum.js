// Cây học liệu và cách chọn câu hỏi dùng chung cho khu đọc và phòng ôn tập.
import { active, byId } from '../api.js';
export const levels = {
  lesson: 'Theo bài học',
  chapter: 'Theo chương',
  grade: 'Theo khối lớp',
  exam: 'Thi thử THPT'
};
export const difficulties = {
  recognition: 'Nhận biết',
  understanding: 'Thông hiểu',
  application: 'Vận dụng'
};
export const lessonsFor = (grade, chapter = '') =>
  active('lessons')
    .filter((l) => (!grade || l.grade === Number(grade)) && (!chapter || l.chapterId === chapter))
    .sort((a, b) => a.grade - b.grade || a.order - b.order);
export const chaptersFor = (grade) =>
  active('chapters')
    .filter((c) => !grade || c.grade === Number(grade))
    .sort((a, b) => a.grade - b.grade || a.order - b.order);
export function lessonForQuestion(q) {
  return (
    byId('lessons', q.lessonId) ||
    active('lessons').find((l) => l.relatedEventIds.includes(q.relatedEventId))
  );
}
export function selectQuestions(bank, selection) {
  const { level, grade, chapterId, lessonId } = selection;
  const rows = bank.filter(
    (q) =>
      q.origin === 'authored' &&
      (!grade || q.grade === Number(grade)) &&
      (!chapterId || q.chapterId === chapterId) &&
      (!lessonId || q.lessonId === lessonId)
  );
  // Đề lớp giữ đủ bài và ba mức độ, không cắt theo thứ tự đầu danh sách.
  if (level !== 'grade') return rows;
  const selected = [];
  for (const lesson of lessonsFor(grade)) {
    const qs = rows.filter((q) => q.lessonId === lesson.id);
    for (const difficulty of Object.keys(difficulties)) {
      const q = qs.find((q) => q.difficulty === difficulty);
      if (q) selected.push(q);
    }
  }
  return selected;
}
export function resultBreakdown(questions, answers, score, full) {
  const split = (key, label) => {
    const groups = new Map();
    for (const q of questions) {
      const lesson = lessonForQuestion(q);
      const id = key(q, lesson);
      if (!id) continue;
      const row = groups.get(id) || { id, title: label(id), earned: 0, total: 0, count: 0 };
      row.earned += score(q, answers[q.id]);
      row.total += full(q);
      row.count++;
      groups.set(id, row);
    }
    return [...groups.values()].map((r) => ({
      ...r,
      percent: Math.round((r.earned / r.total) * 100)
    }));
  };
  return {
    grades: split(
      (q, l) => String(l?.grade || q.grade || ''),
      (g) => 'Lớp ' + g
    ),
    chapters: split(
      (q, l) => l?.chapterId || q.chapterId,
      (id) => byId('chapters', id)?.title || id
    ),
    lessons: split(
      (q, l) => l?.id,
      (id) => byId('lessons', id)?.title || id
    )
  };
}
