// Biên dịch học liệu đã biên soạn. Không thay câu chữ hay khóa đáp án của 60 câu đề gốc.
import fs from 'node:fs';
import { course10, chapters10 } from './course10.mjs';
import { course10more } from './course10b.mjs';
import { course11, chapters11 } from './course11.mjs';
import { course12, chapters12 } from './course12.mjs';
import { course12more } from './course12b.mjs';
import { details } from './course-details.mjs';
import { courseQuotes } from './course-quotes.mjs';
import { enrichment10 } from './lesson-enrichment-10.mjs';
import { enrichment11 } from './lesson-enrichment-11.mjs';
import { enrichment12 } from './lesson-enrichment-12.mjs';
const enrichment = { ...enrichment10, ...enrichment11, ...enrichment12 };
const previous = JSON.parse(fs.readFileSync('db.json', 'utf8'));
const books = JSON.parse(fs.readFileSync('assets/data/book-index.json', 'utf8'));
const all = [
  [10, [...course10, ...course10more], chapters10],
  [11, course11, chapters11],
  [12, [...course12, ...course12more], chapters12]
];
const stamp = '2026-12-29T00:00:00.000Z';
const make = (x) => ({ createdAt: stamp, updatedAt: stamp, status: 'active', ...x });
const id = (g, n) => 'l' + g + '-' + String(n).padStart(2, '0');
const cid = (g, n) => 'c' + g + '-' + String(n).padStart(2, '0');
const pid = (g, n) => (g === 12 ? 'p' + n : 'p' + g + '-' + n);
const gradeEvents = {
  1: ['e02', 'e30'],
  2: ['e01', 'e03', 'e07', 'e36'],
  3: ['e26', 'e27'],
  4: ['e04', 'e05', 'e28'],
  5: ['e06'],
  6: ['e09', 'e10', 'e11', 'e12', 'e46', 'e47'],
  7: ['e13', 'e14', 'e15', 'e16', 'e17', 'e31', 'e33', 'e48'],
  8: ['e18', 'e19', 'e20', 'e21', 'e32', 'e49', 'e50', 'e51'],
  9: ['e22', 'e41', 'e42', 'e43'],
  10: ['e23', 'e24'],
  11: ['e23', 'e24', 'e25', 'e37'],
  12: ['e08', 'e34', 'e35', 'e45'],
  13: ['e13', 'e17', 'e20'],
  14: ['e05', 'e25', 'e30'],
  15: ['e08', 'e09', 'e10'],
  16: ['e09', 'e11', 'e12'],
  17: ['e29', 'e44']
};
const anchors12 = {
  1: 'e02',
  2: 'e03',
  3: 'e27',
  4: 'e04',
  5: 'e06',
  6: 'e11',
  7: 'e16',
  8: 'e21',
  9: 'e43',
  10: 'e23',
  11: 'e25',
  12: 'e34',
  13: 'e20',
  14: 'e05',
  15: 'e08',
  16: 'e09',
  17: 'e44'
};
// Dựng lại phần sinh tự động nhưng giữ dữ liệu nghiệp vụ và chỉnh sửa ảnh hiện có.
const data = {
  ...previous,
  grades: [],
  chapters: [],
  lessons: [],
  quizQuestions: previous.quizQuestions.filter((q) => !/^ql(?:10|11|12)-/.test(q.id)),
  periods: previous.periods.filter((p) => !/^p(?:10|11)-/.test(p.id)),
  timelines: previous.timelines.filter((t) => !/^curriculum-(?:10|11|12)$/.test(t.id))
};
const attributions = fs.existsSync('assets/data/event-images.json')
  ? JSON.parse(fs.readFileSync('assets/data/event-images.json', 'utf8'))
  : {};
const ref = (g, n, b) => {
  const nums = Array.isArray(n) ? n : [n];
  const list = books[g + '-' + b];
  const selected = nums.map((num) => list.find((x) => x.number === num));
  if (selected.some((x) => !x)) throw Error('Thiếu tham chiếu ' + g + '/' + b + '/' + n);
  return { label: 'Lịch sử ' + g + ' · Bài ' + nums.join(', '), sources: selected };
};
for (const [g, rows, titles] of all) {
  data.grades.push(
    make({
      id: 'g' + g,
      number: g,
      title: 'Lớp ' + g,
      order: g,
      description:
        g === 10
          ? 'Nền tảng sử học, các nền văn minh và tiến bộ kĩ thuật'
          : g === 11
            ? 'Cách mạng, độc lập dân tộc, cải cách và biển đảo'
            : 'Thế giới hiện đại và lịch sử Việt Nam từ thế kỉ XX'
    })
  );
  titles.forEach((title, i) =>
    data.chapters.push(
      make({
        id: cid(g, i + 1),
        grade: g,
        periodId: pid(g, i + 1),
        order: i + 1,
        title,
        description: 'Những kiến thức cốt lõi về ' + title.toLowerCase(),
        books: ['KNTT', 'CTST', 'CD']
      })
    )
  );
  for (const row of rows) {
    const [n, c, title, nums, year, anchor, image, context, progress, figures, meaning, ...tasks] =
      row;
    const lessonId = id(g, n),
      chapterId = cid(g, c),
      periodId = pid(g, c);
    const extra = details[lessonId];
    if (!extra) throw Error('Thiếu phân tích ' + lessonId);
    const extension = enrichment[lessonId];
    if (!extension?.sections?.length || extension.review?.length !== 2)
      throw Error('Thiếu nội dung mở rộng hoặc câu tự kiểm tra ' + lessonId);
    const refs = Object.fromEntries(
      ['KNTT', 'CTST', 'CD'].map((b, i) => [b, ref(g, nums[i], ['kn', 'ct', 'cd'][i])])
    );
    const textbookRefs = Object.fromEntries(Object.entries(refs).map(([b, r]) => [b, r.label]));
    const textbookSources = Object.fromEntries(
      Object.entries(refs).map(([b, r]) => [b, r.sources[0].url])
    );
    const sourceList = Object.entries(refs).flatMap(([b, r]) =>
      r.sources.map((x) => ({ title: b + ' · ' + x.title, url: x.url }))
    );
    let eventId =
      g === 12
        ? anchors12[n]
        : g === 11 && n === 3
          ? 'e40'
          : g === 11 && n === 8
            ? 'e38'
            : 'ev' + g + '-' + String(n).padStart(2, '0');
    let related = g === 12 ? gradeEvents[n] : [eventId];
    if (eventId.startsWith('ev')) {
      const old = data.events.find((e) => e.id === eventId);
      const event = make({
        ...old,
        id: eventId,
        periodId,
        date: String(year),
        year,
        title: anchor,
        image: attributions[eventId]?.image || old?.image || image,
        figures: figures.split('. ')[0] + '.',
        summary: context.split('. ')[0] + '.',
        detail: progress,
        meaning,
        grade: g,
        textbookRefs,
        lessonIds: [lessonId],
        datePrecision: 'year',
        approximate: g === 10 && year < 1000
      });
      if (old) Object.assign(old, event);
      else data.events.push(event);
    }
    const lesson = make({
      id: lessonId,
      grade: g,
      chapterId,
      periodId,
      order: n,
      title,
      updatedAt: '2026-12-30T00:00:00.000Z',
      summary: context.split('. ')[0] + '.',
      objectives: [
        'Trình bày bối cảnh và các nội dung chính của ' + title.toLowerCase() + '.',
        'Nhận diện, sắp xếp mốc thời gian và sử dụng đúng các khái niệm của bài.',
        'Giải thích ý nghĩa, mối liên hệ và giới hạn của những biến đổi đã học.',
        'Đối chiếu tư liệu, ảnh và vận dụng kiến thức để xử lí một tình huống có căn cứ.'
      ],
      sections: [
        { title: 'Bối cảnh lịch sử', paragraphs: [context] },
        { title: 'Diễn biến và kiến thức trọng tâm', paragraphs: [progress, extra.focus] },
        { title: 'Nhân vật, sự kiện và tư liệu tiêu biểu', paragraphs: [figures] },
        { title: 'Ý nghĩa và bài học kinh nghiệm', paragraphs: [meaning] },
        ...extension.sections
      ],
      review: extension.review,
      chronology: extra.dates.map(([year, label]) => ({
        year,
        label,
        detail:
          year < 1000 && g === 10
            ? 'Mốc định vị trong bài; với thời cổ đại cần đọc cùng phạm vi thời gian và bằng chứng được nêu trong nội dung.'
            : 'Đối chiếu mốc với bối cảnh và kiến thức trọng tâm của bài.'
      })),
      relatedEventIds: related,
      textbookRefs,
      textbookSources,
      sources: [...sourceList, ...(extension.sources || [])],
      quote: courseQuotes[lessonId] || {
        text: progress.split('. ')[0] + '.',
        citation: 'Nội dung do nhóm biên soạn; đối chiếu ' + sourceList[0].title,
        url: sourceList[0].url,
        kind: 'adapted'
      },
      readingMinutes: Math.max(
        4,
        Math.ceil(
          [context, progress, figures, meaning, extra.focus,
            ...extension.sections.flatMap(section => section.paragraphs),
            ...extension.review.flatMap(item => [item.question, item.answer])
          ].join(' ').split(/\s+/).length / 170
        )
      ),
      image: attributions[eventId]?.image || data.events.find((e) => e.id === eventId).image
    });
    if (courseQuotes[lessonId])
      lesson.sources.push({ title: lesson.quote.citation, url: lesson.quote.url });
    data.lessons.push(lesson);
    tasks.forEach((t, j) => {
      const [question, answer, ...wrong] = t;
      const offset = (n + j + g) % 4;
      const options = [...wrong];
      options.splice(offset, 0, answer);
      const detail = j === 0 ? progress : j === 1 ? figures : meaning;
      data.quizQuestions.push(
        make({
          id: 'ql' + g + '-' + n + '-' + (j + 1),
          type: 'mcq',
          question,
          options,
          answer: offset,
          explanation: answer + '. ' + detail,
          lessonId,
          lessonIds: [lessonId],
          chapterId,
          grade: g,
          periodId,
          relatedEventId: eventId,
          source: 'Ôn tập biên soạn · ' + title,
          sourceUrl: textbookSources.KNTT,
          examYear: 0,
          examCode: 'CURRICULUM',
          number: (g - 10) * 1000 + n * 10 + j + 1,
          textbookRefs,
          difficulty: ['recognition', 'understanding', 'application'][j],
          origin: 'authored'
        })
      );
    });
    // Mỗi bài có tư liệu, bốn mệnh đề và giải thích riêng, không giả nhãn đề chính thức.
    const first = extra.dates[0],
      last = extra.dates.at(-1),
      yearLabel = (y) => (y < 0 ? Math.abs(y) + ' TCN' : String(y));
    const assertions = [
      {
        text: 'Theo niên biểu, mốc “' + first[1] + '” được đặt ở năm ' + yearLabel(first[0]) + '.',
        answer: true,
        why:
          'Niên biểu của bài ghi mốc ' +
          first[1] +
          ' ở ' +
          yearLabel(first[0]) +
          '. Các mốc cổ đại có thể là mốc định vị xấp xỉ.'
      },
      {
        text: 'Mốc “' + last[1] + '” diễn ra trước mốc “' + first[1] + '”.',
        answer: false,
        why:
          'Thứ tự đúng là ' +
          first[1] +
          ' (' +
          yearLabel(first[0]) +
          '), sau đó ' +
          last[1] +
          ' (' +
          yearLabel(last[0]) +
          ').'
      },
      { text: extra.claims[0], answer: true, why: extra.claims[1] },
      { text: extra.claims[2], answer: false, why: extra.claims[3] }
    ];
    const offset = (n + g) % 4;
    const ordered = [...assertions.slice(offset), ...assertions.slice(0, offset)];
    data.quizQuestions.push(
      make({
        id: 'ql' + g + '-' + n + '-4',
        type: 'tf',
        question: 'Đọc tư liệu, kết hợp niên biểu và kiến thức bài học để xác định từng nhận định.',
        passage: [progress, extra.focus].join('\n\n'),
        citation: 'Tư liệu học tập do nhóm biên soạn; đối chiếu ' + sourceList[0].title,
        options: ordered.map((s) => s.text),
        answer: ordered.map((s) => s.answer),
        statementExplanations: ordered.map((s) => s.why),
        explanation: ordered
          .map(
            (s, i) => String.fromCharCode(97 + i) + ') ' + (s.answer ? 'Đúng. ' : 'Sai. ') + s.why
          )
          .join('\n'),
        lessonId,
        lessonIds: [lessonId],
        chapterId,
        grade: g,
        periodId,
        relatedEventId: eventId,
        source: 'Tư liệu ôn tập biên soạn · ' + title,
        sourceUrl: textbookSources.KNTT,
        examYear: 0,
        examCode: 'CURRICULUM',
        number: (g - 10) * 1000 + n * 10 + 4,
        textbookRefs,
        difficulty: 'application',
        origin: 'authored'
      })
    );
  }
}
for (const p of data.chapters.filter((c) => c.grade !== 12)) {
  const lesson = data.lessons.find((l) => l.chapterId === p.id);
  const ids = new Set(
    data.lessons.filter((l) => l.chapterId === p.id).flatMap((l) => l.relatedEventIds)
  );
  const ev = data.events.filter((e) => ids.has(e.id));
  data.periods.push(
    make({
      id: p.periodId,
      chapterId: p.id,
      title: p.title,
      short: 'L' + p.grade + ' · ' + p.title,
      start: Math.min(...ev.map((e) => e.year)),
      end: Math.max(...ev.map((e) => e.year)),
      image: lesson.image,
      description: p.description,
      grade: p.grade,
      books: p.books
    })
  );
}
for (const e of data.events) {
  e.lessonIds = data.lessons.filter((l) => l.relatedEventIds.includes(e.id)).map((l) => l.id);
  const mapping = attributions[e.id];
  if (mapping) {
    e.image = mapping.image;
    e.photoNote = mapping.note;
  }
}
for (const q of data.quizQuestions.filter((q) => q.origin !== 'authored')) {
  const lesson =
    data.lessons.find((l) => l.relatedEventIds.includes(q.relatedEventId)) ||
    data.lessons.find((l) => l.grade === 12 && l.periodId === q.periodId);
  if (lesson)
    Object.assign(q, {
      lessonId: lesson.id,
      lessonIds: data.lessons
        .filter((l) => l.relatedEventIds.includes(q.relatedEventId))
        .map((l) => l.id),
      chapterId: lesson.chapterId,
      grade: lesson.grade,
      difficulty: q.type === 'tf' ? 'application' : 'understanding',
      origin: 'exam'
    });
}
for (const [g, rows] of all) {
  const linked = [
    ...new Set(data.lessons.filter((l) => l.grade === g).flatMap((l) => l.relatedEventIds))
  ];
  data.timelines.push(
    make({
      id: 'curriculum-' + g,
      title: 'Lớp ' + g + ' · Các mốc bài học',
      description: 'Mốc và tư liệu liên kết với nội dung lớp ' + g,
      eventIds: linked.sort(
        (a, b) =>
          data.events.find((e) => e.id === a).year - data.events.find((e) => e.id === b).year
      ),
      ownerId: 'u2'
    })
  );
}
for (const l of data.lessons) {
  l.image = data.events.find((e) => e.id === l.relatedEventIds[0]).image;
}
const text = JSON.stringify(data, null, 2) + '\n';
fs.writeFileSync('db.json', text);
fs.writeFileSync('assets/data/db.json', text);
console.log(Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length])));
