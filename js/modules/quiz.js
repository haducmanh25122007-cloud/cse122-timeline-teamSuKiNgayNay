// Thi thử, luyện theo chủ đề và xem lại kết quả.
import {
  $,
  main,
  params,
  href,
  esc,
  heading,
  link,
  btn,
  field,
  on,
  empty,
  icon,
  tag,
  pad,
  date,
  books,
  modal,
  toast,
  events
} from '../ui.js';
import { db, save, active, byId, uid } from '../api.js';
import { current } from '../auth.js';
import { grade, perfect, score, full, answered, answerText } from './scoring.js';
import {
  levels,
  difficulties,
  chaptersFor,
  lessonsFor,
  lessonForQuestion,
  selectQuestions,
  resultBreakdown
} from './curriculum.js';

const EXAM_MINUTES = 50;
const QUESTION_COUNT = 28;
let session,
  questions,
  timer,
  key,
  bank,
  locked = false;
const ownResults = () =>
  db.quizResults
    .filter((r) => r.userId === current().id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
const names = {
  ...levels,
  exam: 'Thi thử',
  practice: 'Luyện tập',
  review: 'Ôn câu sai',
  history: 'Lịch sử & câu sai'
};
const examSet = () =>
  active('quizQuestions')
    .filter((q) => q.examCode === '0801')
    .sort((a, b) => a.type.localeCompare(b.type) || a.number - b.number);

// Đề tự biên soạn lấy luân phiên các chương, phân biệt rõ với đề chính thức.
function curriculumExam() {
  const rows = bank.filter((q) => q.origin === 'authored' && q.grade === 12);
  const pick = (type, count) => {
    const groups = chaptersFor(12).map((c) => {
      const lessons = lessonsFor(12, c.id).map((l) =>
        rows.filter((q) => q.lessonId === l.id && q.type === type)
      );
      const ordered = [];
      for (let round = 0; round < Math.max(0, ...lessons.map((q) => q.length)); round++)
        lessons.forEach((questions, i) => {
          if (round < questions.length) ordered.push(questions[(round + i) % questions.length]);
        });
      return ordered;
    });
    const selected = [];
    for (let i = 0; groups.some((g) => g[i]) && selected.length < count; i++)
      for (const group of groups) {
        if (group[i] && selected.length < count) selected.push(group[i]);
      }
    return selected;
  };
  return [...pick('mcq', 24), ...pick('tf', 4)];
}

// Mỗi câu chỉ tính lần trả lời gần nhất.
function wrongList() {
  const seen = new Set(),
    list = [];
  for (const r of ownResults())
    for (const id of r.questionIds) {
      if (seen.has(id)) continue;
      seen.add(id);
      const q = bank.find((x) => x.id === id);
      if (q && !perfect(q, r.answers[id])) list.push(q);
    }
  return list;
}

function saveAttempt() {
  localStorage.setItem(key, JSON.stringify(session));
}

// Khởi tạo lượt làm bài và thời hạn tuyệt đối.
function begin(mode, list, selection = {}) {
  if (!list.length) return toast('Hãy chọn một bộ câu hỏi có dữ liệu.');
  const legacy = selection.format === 'legacy';
  if (
    mode === 'exam' &&
    (legacy
      ? list.length !== 40 || list.some((q) => q.type !== 'mcq')
      : list.length !== QUESTION_COUNT ||
        list.filter((q) => q.type === 'mcq').length !== 24 ||
        list.filter((q) => q.type === 'tf').length !== 4)
  )
    return toast(
      legacy
        ? 'Đề cũ cần đủ 40 câu lựa chọn. Hãy kiểm tra nguồn dữ liệu.'
        : 'Đề chưa đủ cấu trúc 24 câu lựa chọn và 4 câu đúng/sai. Hãy kiểm tra nguồn dữ liệu.'
    );
  const now = Date.now();
  session = {
    token: uid(),
    mode,
    ...selection,
    ids: list.map((q) => q.id),
    answers: {},
    flags: [],
    index: 0,
    started: now,
    end: mode === 'exam' ? now + EXAM_MINUTES * 60 * 1000 : null
  };
  questions = list;
  saveAttempt();
  run();
}

function tabs(mode) {
  return `
    <nav class="quiz-tabs cluster" aria-label="Chế độ ôn tập">
      ${[
        ['lesson', 'book'],
        ['chapter', 'file'],
        ['grade', 'grid'],
        ['exam', 'clock'],
        ['practice', 'book'],
        ['history', 'reset']
      ]
        .map(([id, glyph]) =>
          btn(names[id], `data-tab="${id}" aria-pressed="${mode === id}"`, glyph, 'pill')
        )
        .join('')}
    </nav>
  `;
}

// Chọn chế độ học và dừng đồng hồ của lượt trước.
function menu(mode = 'exam') {
  clearInterval(timer);
  main.classList.remove('timed-exam');
  const requested = new URLSearchParams(location.search);
  history.replaceState({}, '', '?mode=' + mode);
  const results = ownResults();
  const exams = results.filter((r) => r.mode === 'exam');
  main.innerHTML = `
    <div class="wrap within">
      ${heading('Phòng luyện thi', 'Ôn thi tốt nghiệp THPT', 'Lịch sử · Chương trình GDPT 2018', tabs(mode))}
      <div id="mode-body" class="stack-lg"></div>
    </div>
  `;
  const body = $('#mode-body');
  if (mode === 'exam') return examMenu(body, exams);
  if (['lesson', 'chapter', 'grade'].includes(mode)) return scopeMenu(body, mode, requested);
  if (mode === 'practice') return practiceMenu(body);
  historyMenu(body, results);
}

// Ba cấp nội dung cùng đi theo cây khối → chương → bài, giữ lựa chọn khi mở liên kết.
function scopeMenu(body, mode, requested) {
  const requestedLesson = byId('lessons', requested.get('lessonId'));
  let chosenGrade = Number(requestedLesson?.grade || requested.get('grade') || 10);
  if (![10, 11, 12].includes(chosenGrade)) chosenGrade = 10;
  let chosenChapter = requestedLesson?.chapterId || requested.get('chapterId') || '';
  let chosenLesson = requestedLesson?.id || '';
  const book = requested.get('book') || localStorage.getItem('skn.book.' + current().id) || '';
  const intro = {
    lesson: 'Luyện đúng kiến thức của một bài, đọc lời giải và quay lại nội dung ngay tại mỗi câu.',
    chapter: 'Tổng hợp toàn bộ các bài trong chương với câu nhận biết, thông hiểu và vận dụng.',
    grade: 'Mỗi bài đóng góp ba mức độ câu hỏi, bao phủ tất cả chương của khối đã chọn.'
  };
  body.innerHTML = `
    <section class="panel stack">
      <div class="stack-sm"><span class="eyebrow">Cấp ${['lesson', 'chapter', 'grade'].indexOf(mode) + 1} · Ôn tập chủ động</span><h2>${esc(names[mode])}</h2><p class="sub">${intro[mode]}</p></div>
      <form id="scope-filters" class="grid2">
        ${field(
          'quiz-grade',
          'Khối lớp',
          chosenGrade,
          [10, 11, 12].map((g) => [g, 'Lớp ' + g]),
          ''
        )}
        ${mode !== 'grade' ? field('quiz-chapter', 'Chương / Chủ đề', '', [], '') : ''}
        ${mode === 'lesson' ? field('quiz-lesson', 'Bài học', '', [], '') : ''}
        ${field('quiz-book', 'Bộ sách đối chiếu', book, [['', 'Cả ba bộ SGK'], ...books()], '')}
      </form>
      <div id="scope-summary" class="inset stack-sm" aria-live="polite"></div>
      <div class="rowline"><strong id="scope-count" aria-live="polite"></strong>${btn('Bắt đầu ôn tập', 'id="start-scope"', 'play', 'button primary')}</div>
    </section>
    <section class="panel stack-sm"><h3>Học, làm bài, tự kiểm tra</h3><p class="sub">Lời giải xuất hiện khi trả lời đủ câu. Bạn có thể đánh dấu, lưu lượt đang làm và nộp để xem phân tích theo khối, chương và bài. Điểm được quy đổi về thang 10.</p><a id="scope-read" class="text-link" href="${href('student-timeline')}?view=lessons&grade=${chosenGrade}">Mở nội dung bài học ${icon('book')}</a></section>
  `;
  let subset = [];
  function updateChapters() {
    const rows = chaptersFor(chosenGrade);
    if (!rows.some((c) => c.id === chosenChapter)) chosenChapter = rows[0]?.id || '';
    if ($('#quiz-chapter'))
      $('#quiz-chapter').innerHTML = rows
        .map(
          (c) =>
            `<option value="${esc(c.id)}" ${c.id === chosenChapter ? 'selected' : ''}>${esc(c.title)}</option>`
        )
        .join('');
    updateLessons();
  }
  function updateLessons() {
    const rows = lessonsFor(chosenGrade, chosenChapter);
    if (!rows.some((l) => l.id === chosenLesson)) chosenLesson = rows[0]?.id || '';
    if ($('#quiz-lesson'))
      $('#quiz-lesson').innerHTML = rows
        .map(
          (l) =>
            `<option value="${esc(l.id)}" ${l.id === chosenLesson ? 'selected' : ''}>${esc(l.title)}</option>`
        )
        .join('');
    updateCount();
  }
  function selection() {
    return {
      level: mode,
      grade: chosenGrade,
      chapterId: mode === 'grade' ? '' : chosenChapter,
      lessonId: mode === 'lesson' ? chosenLesson : ''
    };
  }
  function updateCount() {
    subset = selectQuestions(bank, selection());
    const content = lessonsFor(chosenGrade, mode === 'grade' ? '' : chosenChapter).filter(
      (l) => mode !== 'lesson' || l.id === chosenLesson
    );
    const title =
      mode === 'lesson'
        ? byId('lessons', chosenLesson)?.title
        : mode === 'chapter'
          ? byId('chapters', chosenChapter)?.title
          : 'Tổng hợp Lớp ' + chosenGrade;
    $('#scope-summary').innerHTML =
      `<strong>${esc(title || 'Chưa có nội dung')}</strong><span class="sub small">${content.length} bài học · ${[...new Set(content.map((l) => l.chapterId))].length} chương · ${subset.filter((q) => q.type === 'mcq').length} câu lựa chọn · ${subset.filter((q) => q.type === 'tf').length} câu đúng/sai</span><div class="cluster">${Object.entries(
        difficulties
      )
        .map(([d, label]) => tag(label + ': ' + subset.filter((q) => q.difficulty === d).length))
        .join('')}</div>`;
    $('#scope-count').textContent = subset.length + ' câu phù hợp';
    $('#start-scope').disabled = !subset.length;
    const query = new URLSearchParams({ mode, grade: String(chosenGrade) });
    if (mode !== 'grade') query.set('chapterId', chosenChapter);
    if (mode === 'lesson') query.set('lessonId', chosenLesson);
    if ($('#quiz-book').value) query.set('book', $('#quiz-book').value);
    const reading = new URLSearchParams({ view: 'lessons', grade: String(chosenGrade) });
    if (mode === 'chapter') reading.set('chapterId', chosenChapter);
    if (mode === 'lesson') reading.set('lessonId', chosenLesson);
    if ($('#quiz-book').value) reading.set('book', $('#quiz-book').value);
    $('#scope-read').href = href('student-timeline') + '?' + reading;
    history.replaceState({}, '', '?' + query);
  }
  $('#scope-filters').addEventListener('submit', (e) => e.preventDefault());
  $('#quiz-grade').addEventListener('change', (e) => {
    chosenGrade = Number(e.target.value);
    chosenChapter = '';
    chosenLesson = '';
    updateChapters();
  });
  $('#quiz-chapter')?.addEventListener('change', (e) => {
    chosenChapter = e.target.value;
    chosenLesson = '';
    updateLessons();
  });
  $('#quiz-lesson')?.addEventListener('change', (e) => {
    chosenLesson = e.target.value;
    updateCount();
  });
  $('#quiz-book').addEventListener('change', updateCount);
  $('#start-scope').addEventListener('click', () =>
    begin(mode, subset, {
      ...selection(),
      book: $('#quiz-book').value,
      title:
        mode === 'lesson'
          ? byId('lessons', chosenLesson)?.title
          : mode === 'chapter'
            ? byId('chapters', chosenChapter)?.title
            : 'Tổng hợp Lớp ' + chosenGrade
    })
  );
  updateChapters();
}

// Giới thiệu đề và tổng hợp kết quả thi thử.
function examMenu(body, exams) {
  body.innerHTML = `
    <section class="quiz-hero">
      <div class="stack">
        <div class="eyebrow" id="exam-label">Cấp 4 · Đề chính thức năm 2025 · Mã 0801</div>
        <h2>Sẵn sàng thử sức?</h2>
        ${field(
          'exam-kind',
          'Chọn đề thi 50 phút',
          'official',
          [
            ['official', 'Đề chính thức 2025 · Mã 0801'],
            ['curriculum', 'Đề tổng hợp GDPT 2018 · Biên soạn']
          ],
          ''
        )}
        <p>Hoàn thành hai phần trong 50 phút. Bạn có thể đánh dấu câu cần xem lại và quay về bất kỳ câu nào trước khi nộp.</p>
        <div class="cluster">
          ${tag('50 phút')}
          ${tag('28 câu')}
          ${tag('Thang điểm 10')}
        </div>
        <div>
          ${btn('Bắt đầu thi thử', 'id="begin"', 'play', 'button primary')}
        </div>
      </div>
      <div class="exam-sheet">
        <div class="rowline">
          <strong>Cấu trúc bài thi</strong>
          ${icon('quiz')}
        </div>
        <div class="list-item stack-sm">
          <strong>Phần I · 6 điểm</strong>
          <p>24 câu chọn một trong bốn phương án. Mỗi câu đúng được 0,25 điểm.</p>
        </div>
        <div class="list-item stack-sm">
          <strong>Phần II · 4 điểm</strong>
          <p>4 câu đúng/sai. Đúng 1, 2, 3 hoặc 4 ý trong một câu lần lượt được 0,1, 0,25, 0,5 hoặc 1 điểm.</p>
        </div>
      </div>
    </section>
    <section class="grid3">
      ${[
        ['Lượt thi thử', exams.length],
        ['Điểm cao nhất', exams.length ? Math.max(...exams.map((r) => r.score)) + '/10' : '—'],
        ['Câu cần ôn', wrongList().length]
      ]
        .map(
          ([k, v]) => `<div class="panel stack-sm"><span class="sub">${k}</span><h2>${v}</h2></div>`
        )
        .join('')}
    </section>
    <p class="sub small" id="exam-source-note">Đề giữ thứ tự câu và phương án của mã 0801. Đoạn trích và bảng dẫn liệu được lược thuật, có ghi xuất xứ. Đồng hồ tiếp tục chạy khi đóng hoặc tải lại trang.</p>
    <section class="panel stack">
      <div class="stack-sm"><h2>Tuyển chọn đề thật 2021–2024 & đề tham khảo</h2><p class="sub">Các bộ dưới đây là những câu đã đối chiếu nguồn, chưa phải toàn bộ đề của từng năm. Chế độ luyện không bấm giờ, giữ đúng đáp án và ghi rõ xuất xứ.</p></div>
      <div class="grid2">${field('archive-year', 'Nguồn câu hỏi', '2021', [2021, 2022, 2023, 2024].map((y) => [y, 'Đề chính thức ' + y]).concat([['ref', 'Đề tham khảo 2025 · GDPT 2018']]), '')}<div class="stack-sm"><strong id="archive-count" aria-live="polite"></strong>${btn('Luyện bộ tuyển chọn', 'id="begin-archive"', 'play', 'button')}<a id="archive-source" class="text-link" href="#" target="_blank" rel="noopener">Đọc toàn bộ đề tại nguồn ${icon('open')}</a></div></div>
    </section>
  `;
  $('#exam-kind').addEventListener('change', (e) => {
    const authored = e.target.value === 'curriculum';
    $('#exam-label').textContent = authored
      ? 'Cấp 4 · Đề tổng hợp GDPT 2018 · Biên soạn'
      : 'Cấp 4 · Đề chính thức năm 2025 · Mã 0801';
    $('#exam-source-note').textContent = authored
      ? 'Đề do dự án biên soạn từ học liệu Lớp 12, chọn luân phiên các chương. Cấu trúc chấm điểm 24 + 4; không phải đề chính thức của Bộ GD&ĐT. Đồng hồ tiếp tục khi tải lại trang.'
      : 'Đề giữ thứ tự câu và phương án của mã 0801. Đoạn trích và bảng dẫn liệu được lược thuật, có ghi xuất xứ. Đồng hồ tiếp tục chạy khi đóng hoặc tải lại trang.';
  });
  $('#begin').addEventListener('click', () => {
    const authored = $('#exam-kind').value === 'curriculum';
    begin('exam', authored ? curriculumExam() : examSet(), {
      title: authored ? 'Đề tổng hợp GDPT 2018 · Biên soạn' : 'Đề chính thức 2025 · Mã 0801',
      examCode: authored ? 'CURRICULUM-12' : '0801'
    });
  });
  const archiveRows = () =>
    bank.filter(
      (q) =>
        q.origin !== 'authored' &&
        ($('#archive-year').value === 'ref'
          ? q.examCode === 'Tham khảo'
          : String(q.examYear) === $('#archive-year').value && q.examCode !== 'Tham khảo')
    );
  const completeArchive = (rows) =>
    rows.length === 40 &&
    rows.every((q) => q.type === 'mcq') &&
    new Set(rows.map((q) => q.examCode)).size === 1;
  const archiveCount = () => {
    const rows = archiveRows(),
      n = rows.length;
    $('#archive-count').textContent =
      n + (completeArchive(rows) ? ' câu · Đề đầy đủ · 50 phút' : ' câu trong bộ tuyển chọn');
    $('#begin-archive').disabled = !n;
    $('#begin-archive').innerHTML =
      icon('play') + (completeArchive(rows) ? 'Thi thử đề đầy đủ' : 'Luyện bộ tuyển chọn');
    $('#archive-source').hidden = !n;
    $('#archive-source').href = rows[0]?.sourceUrl || '#';
  };
  $('#archive-year').addEventListener('change', archiveCount);
  $('#begin-archive').addEventListener('click', () => {
    const rows = archiveRows(),
      complete = completeArchive(rows);
    begin(complete ? 'exam' : 'practice', rows, {
      format: complete ? 'legacy' : '',
      examCode: rows[0]?.examCode || '',
      title:
        $('#archive-year').value === 'ref'
          ? 'Tuyển chọn đề tham khảo 2025'
          : (complete ? 'Đề chính thức ' : 'Tuyển chọn đề chính thức ') + $('#archive-year').value
    });
  });
  archiveCount();
}
// Đề tham khảo và câu do giáo viên duyệt được lọc riêng với đề chính thức.
function matchesFilters(question, filters) {
  const { period, year, type, book } = filters;
  if (period && question.periodId !== period) return false;
  if (type && question.type !== type) return false;
  if (
    book &&
    (!question.textbookRefs?.[book] || !byId('periods', question.periodId)?.books.includes(book))
  )
    return false;
  if (!year) return true;
  if (year === 'ref') return question.examCode === 'Tham khảo';
  if (year === 'teacher') return question.examCode === 'GV';
  return String(question.examYear) === year && !['GV', 'Tham khảo'].includes(question.examCode);
}

// Lọc câu hỏi theo chủ đề, năm, sách và dạng đề.
function practiceMenu(body) {
  const practiceBank = bank.filter((q) => q.origin !== 'authored');
  const years = [
    ...new Set(practiceBank.filter((q) => q.examCode !== 'GV').map((q) => String(q.examYear)))
  ]
    .sort()
    .reverse();
  body.innerHTML = `
    <section class="panel stack">
      <div class="stack-sm">
        <h2>Luyện theo nội dung</h2>
        <p class="sub">Sau khi chọn đủ đáp án, bạn sẽ thấy lời giải và liên kết đến mốc tương ứng.</p>
      </div>
      <form id="filters" class="grid2">
        ${field('period', 'Chủ đề', params.get('period'), [['', 'Tất cả chủ đề'], ...active('periods').map((p) => [p.id, p.short])], '')}
        ${field('year', 'Năm thi', '', [['', 'Tất cả các năm'], ...years.map((y) => [y, y]), ['ref', 'Đề tham khảo 2025'], ['teacher', 'Câu do giáo viên duyệt']], '')}
        ${field('book', 'Bộ sách', localStorage.getItem('skn.book.' + current().id), [['', 'Cả ba bộ'], ...books()], '')}
        ${field(
          'type',
          'Dạng câu hỏi',
          '',
          [
            ['', 'Cả hai phần'],
            ['mcq', 'Nhiều lựa chọn'],
            ['tf', 'Đúng / Sai']
          ],
          ''
        )}
      </form>
      <div class="rowline">
        <div id="match-count" aria-live="polite"></div>
        ${btn('Bắt đầu luyện', 'id="practice"', 'play', 'button primary')}
      </div>
    </section>
    <div class="panel stack-sm">
      <h3>Học theo sách của bạn</h3>
      <p class="sub">Các bộ có nhiều nội dung chung. Chọn bộ sách sẽ hiển thị đúng số bài của bộ đó bên cạnh lời giải. Các câu trước năm 2025 được nối với bài học tương ứng trong chương trình mới.</p>
    </div>
  `;
  let subset = [];
  function filter() {
    const f = Object.fromEntries(new FormData($('#filters')));
    subset = practiceBank.filter((question) => matchesFilters(question, f));
    $('#match-count').textContent = subset.length + ' câu phù hợp';
    $('#practice').disabled = !subset.length;
  }
  filter();
  $('#filters').addEventListener('change', filter);
  $('#practice').addEventListener('click', () => {
    const book = $('#book').value;
    begin('practice', subset);
    session.book = book;
    saveAttempt();
    paint();
  });
}

// Mở lại bài đã nộp hoặc luyện những câu sai.
function historyMenu(body, results) {
  const missed = wrongList();
  body.innerHTML = `
    <section class="panel rowline">
      <div class="stack-sm">
        <h2>${missed.length} câu cần ôn lại</h2>
        <p class="sub">Danh sách tính theo lần trả lời gần nhất của mỗi câu, gồm cả câu bỏ trống.</p>
      </div>
      ${btn('Ôn lại câu sai', 'id="review" ' + (!missed.length ? 'disabled' : ''), 'reset', 'button primary')}
    </section>
    <section class="panel stack">
      <h2>Lịch sử làm bài</h2>
      <div>
        ${
          results
            .map(
              (r) => `
                <div class="list-item rowline">
                  <div class="grow">
                    <strong>${esc(names[r.mode] || 'Ôn tập')} · ${r.questionIds.length} câu</strong>
                    ${r.title ? `<p class="small sub">${esc(r.title)}</p>` : ''}
                    <p class="small sub">${date(r.createdAt)} · ${new Date(r.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  ${tag(r.score + '/10', r.score >= 8 ? 'good' : 'warn')}
                  ${btn('Xem kết quả', `data-result="${esc(r.id)}"`, 'right', 'button mini')}
                </div>
              `
            )
            .join('') || empty('Chưa có kết quả', 'Hãy hoàn thành một bài luyện hoặc thi thử.')
        }
      </div>
    </section>
  `;
  $('#review').addEventListener('click', () => begin('review', missed));
}

function source(q, book = '') {
  const refs = Object.entries(q.textbookRefs || {})
    .filter(([k]) => !book || k === book)
    .map(([k, v]) => `<span>${esc(k === 'CD' ? 'Cánh diều' : k)} · ${esc(v)}</span>`)
    .join('');
  return `
    <div class="stack-sm small sub">
      <div class="cluster">
        ${refs}
      </div>
      <div>
        ${q.examCode !== 'CURRICULUM' && q.sourceUrl && /^https:\/\//.test(q.sourceUrl) ? `<a href="${esc(q.sourceUrl)}" target="_blank" rel="noopener">${esc(q.source)} ↗</a>` : esc(q.source)}
      </div>
    </div>
  `;
}

// Liên kết lời giải với nguồn đề và mốc lịch sử.
function feedback(q, a, book = '') {
  const lesson = lessonForQuestion(q);
  return `
    <section class="notice stack-sm ${perfect(q, a) ? '' : 'problem'}">
      <strong>${perfect(q, a) ? 'Chính xác' : 'Cần xem lại'} · ${score(q, a)}/${full(q)} điểm</strong>
      <span>Bạn chọn <b>${answerText(q, a)}</b> · Đáp án <b>${answerText(q, q.answer)}</b></span>
      <p>${esc(q.explanation)}</p>
      ${q.type === 'tf' && q.statementExplanations?.length ? `<ol class="stack-sm small">${q.statementExplanations.map((text, i) => `<li><b>${'abcd'[i]}) ${q.answer[i] ? 'Đúng' : 'Sai'}.</b> ${esc(text)}</li>`).join('')}</ol>` : ''}
      ${source(q, book)}
      <div class="actions">
        ${lesson ? link(href('student-timeline') + '?view=lessons&lessonId=' + encodeURIComponent(lesson.id), 'Đọc lại bài học', 'book', 'text-link') : ''}
        ${q.relatedEventId ? link(href('student-timeline') + '?event=' + encodeURIComponent(q.relatedEventId), 'Xem mốc này trên Trục thời gian', 'arrow', 'text-link') : ''}
      </div>
    </section>
  `;
}

// Tạo lựa chọn cho câu đơn hoặc nhóm đúng sai.
function task(q, a, disabled = false) {
  const option = (value, text, checked, sub = '') => {
    const id = `ans-${q.id}-${sub}-${value}`;
    return `
      <label class="choice" for="${id}"><input id="${id}" type="radio" name="ans-${q.id}-${sub}" data-answer="${sub}" value="${value}" ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}><span>${esc(text)}</span>
      </label>
    `;
  };
  return `
    <div class="stack">
      ${q.passage ? `<blockquote class="reading"><p>${esc(q.passage)}</p><cite>${esc(q.citation)}</cite></blockquote>` : ''}
      <fieldset class="stack">
        <legend>${esc(q.question)}</legend>
        ${
          q.type === 'mcq'
            ? `<div class="stack-sm">${q.options.map((o, i) => option(i, 'ABCD'[i] + '. ' + o, a === i)).join('')}</div>`
            : q.options
                .map(
                  (o, i) =>
                    `
                      <fieldset class="statement">
                        <legend>${'abcd'[i]}) ${esc(o)}</legend>
                        <div class="actions">
                          ${option(1, 'Đúng', a?.[i] === true, i)}
                          ${option(0, 'Sai', a?.[i] === false, i)}
                        </div>
                      </fieldset>
                    `
                )
                .join('')
        }
      </fieldset>
    </div>
  `;
}

// Báo trạng thái đã làm và đánh dấu cho cả người dùng trình đọc màn hình.
function questionButton({ q, i }, index) {
  const done = answered(q, session.answers[q.id]);
  const flagged = session.flags.includes(q.id);
  const label = ['Câu ' + (i + 1), done && 'đã làm', flagged && 'đánh dấu']
    .filter(Boolean)
    .join(', ');
  const classes = [done && 'answered', flagged && 'flagged'].filter(Boolean).join(' ');
  const current = session.index === i ? 'step' : 'false';
  return `
    <button type="button" data-idx="${i}" aria-label="${label}" aria-current="${current}" class="${classes}">${index + 1}</button>
  `;
}

function navGrid() {
  const indexed = questions.map((q, i) => ({ q, i }));
  return ['mcq', 'tf']
    .map((type) => {
      const rows = indexed.filter((item) => item.q.type === type);
      if (!rows.length) return '';
      const title = type === 'mcq' ? 'Phần I · Lựa chọn' : 'Phần II · Đúng / Sai';
      return `
        <section class="stack-sm">
          <strong class="small">${title}</strong>
          <div class="question-grid">${rows.map(questionButton).join('')}</div>
        </section>
      `;
    })
    .join('');
}

function completed() {
  return questions.filter((q) => answered(q, session.answers[q.id])).length;
}

function paint() {
  const i = session.index,
    q = questions[i],
    a = session.answers[q.id];
  const reveal = session.mode !== 'exam' && answered(q, a);
  const flagged = session.flags.includes(q.id);
  $('#question').innerHTML = `
    <header class="rowline">
      <div class="eyebrow">
        ${q.type === 'mcq' ? 'Phần I' : 'Phần II'} · Câu ${questions.slice(0, i + 1).filter((x) => x.type === q.type).length}
      </div>
      ${btn(flagged ? 'Đã đánh dấu' : 'Đánh dấu', `id="flag" aria-pressed="${flagged}"`, 'pin', 'button mini')}
    </header>
    <div class="cluster small sub">${q.grade ? tag('Lớp ' + q.grade) : ''}${q.difficulty ? tag(difficulties[q.difficulty] || q.difficulty) : ''}<span>${esc(q.source)}</span></div>
    ${task(q, a, reveal)}
    ${reveal ? feedback(q, a, session.book) : ''}
    <div class="rowline">
      ${btn('Câu trước', 'id="previous" ' + (i === 0 ? 'disabled' : ''), 'left')}
      ${i === questions.length - 1 ? btn('Nộp bài', 'data-finish', 'send', 'button primary') : btn('Câu tiếp theo', 'id="next"', 'arrow', 'button primary')}
    </div>
  `;
  $('#numbers').innerHTML = navGrid();
  $('#progress-text').textContent = completed() + ' / ' + questions.length + ' câu';
  $('#progress').value = completed();
}

// Tính thời gian còn lại từ hạn nộp, kể cả sau khi tải lại.
function tick() {
  if (!session?.end || locked) return;
  const left = Math.max(0, Math.ceil((session.end - Date.now()) / 1000));
  const clock = $('#timer');
  if (!left) {
    $('dialog[open]')?.close();
    finish();
    return;
  }
  if (!clock) return;
  clock.textContent = pad(Math.floor(left / 60)) + ':' + pad(left % 60);
  if (left < 5 * 60) clock.classList.add('red');
}

// Kết nối các nút điều hướng và trả lời câu hỏi.
function run() {
  locked = false;
  clearInterval(timer);
  main.innerHTML = `
    <div class="wrap within">
      ${heading('Lịch sử · ' + (names[session.mode] || 'Ôn tập'), session.title || (session.mode === 'exam' ? 'Thi thử · Mã 0801' : names[session.mode]), session.mode === 'exam' ? (session.format === 'legacy' ? '40 câu lựa chọn · 50 phút · Cấu trúc trước 2025' : '24 câu lựa chọn · 4 câu đúng/sai · 50 phút') : 'Lời giải kèm nội dung bài học và mốc trục thời gian', session.end ? '<div class="clock flex">' + icon('clock') + '<time id="timer" role="timer"></time></div>' : '')}
      <div class="exam-layout">
        <article id="question" class="panel stack"></article>
        <aside class="panel stack answer-map">
          <div class="rowline">
            <strong>Tiến độ</strong>
            <small id="progress-text"></small>
          </div>
          <progress id="progress" max="${questions.length}" value="0"></progress>
          <div id="numbers" class="stack"></div>
          <div class="cluster small sub">
            <span>● Đã làm</span>
            <span>○ Chưa làm</span>
            <span class="bronze">◆ Đánh dấu</span>
          </div>
          ${btn('Nộp bài', 'data-finish', 'send', 'button primary')}
          ${btn('Lưu và trở về', 'id="pause"', 'left', 'text-link')}
        </aside>
      </div>
    </div>
  `;
  if (session.end) main.classList.add('timed-exam');
  paint();
  if (session.end) {
    timer = setInterval(tick, 500);
    tick();
  }
}

function confirmFinish() {
  const d = modal(
    'Nộp bài?',
    `
      <p>Bạn đã trả lời đủ ${completed()}/${questions.length} câu và đánh dấu ${session.flags.length} câu. Sau khi nộp, bạn có thể xem lời giải.</p>
      <div class="actions">
        ${btn('Làm tiếp', 'data-close')}
        ${btn('Xác nhận nộp', 'id="yes"', 'check', 'button primary')}
      </div>
    `
  );
  $('#yes', d).addEventListener('click', () => {
    d.close();
    finish();
  });
}

// Khóa lượt nộp, chấm điểm và ghi kết quả.
async function finish() {
  if (locked) return;
  locked = true;
  clearInterval(timer);
  main.classList.remove('timed-exam');
  try {
    let result = db.quizResults.find((r) => r.token === session.token);
    if (!result)
      result = await save('quizResults', {
        token: session.token,
        questionIds: session.ids,
        userId: current().id,
        answers: session.answers,
        mode: session.mode,
        title: session.title || names[session.mode],
        level: session.level || session.mode,
        grade: session.grade || null,
        chapterId: session.chapterId || null,
        lessonId: session.lessonId || null,
        book: session.book || '',
        examCode: session.examCode || '',
        format: session.format || (session.mode === 'exam' ? 'gdpt2018' : ''),
        breakdown: resultBreakdown(questions, session.answers, score, full),
        score: grade(questions, session.answers),
        duration: Math.max(
          0,
          Math.round((Math.min(Date.now(), session.end || Date.now()) - session.started) / 1000)
        )
      });
    localStorage.removeItem(key);
    session = null;
    report(result);
  } catch (err) {
    main.innerHTML = `
      <div class="wrap within">
        <h1>Bài làm đã khóa</h1>
        ${empty('Chưa lưu được kết quả', err.message, btn('Thử lại', 'id="retry-save"'))}
      </div>
    `;
    $('#retry-save').addEventListener('click', () => {
      locked = false;
      finish();
    });
  }
}

// Tách kết quả theo chủ đề và hiển thị lời giải.
function report(r) {
  const list = r.questionIds.map((id) => byId('quizQuestions', id)).filter(Boolean);
  const breakdown = resultBreakdown(list, r.answers, score, full);
  const strong = breakdown.chapters.filter((row) => row.percent >= 75).map((row) => row.title);
  const weak = breakdown.lessons.filter((row) => row.percent < 75);
  const analysis = (rows, title) =>
    `<section class="stack-sm"><h3>${title}</h3>${rows.map((row) => `<div class="list-item stack-sm"><div class="rowline"><span class="small">${esc(row.title)}</span><strong>${row.percent}%</strong></div><progress value="${row.percent}" max="100" aria-label="${esc(row.title + ': ' + row.percent + '%')}"></progress><small class="sub">${row.count} câu · ${Math.round(row.earned * 100) / 100}/${Math.round(row.total * 100) / 100} điểm gốc</small></div>`).join('') || '<p class="small sub">Chưa có dữ liệu phân loại.</p>'}</section>`;
  main.innerHTML = `
    <div class="wrap within">
      ${heading('Kết quả · ' + (names[r.mode] || 'Ôn tập'), 'Bạn đạt ' + r.score + '/10 điểm', date(r.createdAt) + ' · ' + list.filter((q) => perfect(q, r.answers[q.id])).length + ' / ' + list.length + ' câu đúng trọn vẹn' + (r.title ? ' · ' + r.title : ''), tabs('history'))}
      <div class="stack-lg">
        <section class="panel grid2">
          <div class="stack">
            <h2>Phân tích kiến thức</h2>
            <p class="small sub">Tỉ lệ điểm đạt được theo khối, chương và bài có câu hỏi trong lượt làm bài. Điểm đúng/sai tính theo số mệnh đề đúng.</p>
            ${analysis(breakdown.grades, 'Theo khối lớp')}
            ${analysis(breakdown.chapters, 'Theo chương / Chủ đề')}
            <details class="list-item"><summary>Phân tích theo bài học · ${breakdown.lessons.length} bài</summary><div class="stack">${analysis(breakdown.lessons, 'Theo bài học')}</div></details>
          </div>
          <div class="stack">
            <div class="inset stack-sm">
              <h3>Điểm mạnh</h3>
              <p>${esc(strong.join(' · ') || 'Chưa có chương đạt 75% số điểm.')}</p>
            </div>
            <div class="notice stack-sm">
              <h3>Nên ôn thêm</h3>
              ${weak.length ? `<ul class="stack-sm">${weak.map((row) => `<li>${link(href('student-timeline') + '?view=lessons&lessonId=' + row.id, row.title + ' · ' + row.percent + '%', '', 'text-link')}</li>`).join('')}</ul>` : '<p>Bạn đã đạt ít nhất 75% ở các bài học có trong đề.</p>'}
            </div>
            <div>
              ${btn('Ôn các câu sai', 'data-tab="history"', 'reset', 'button primary')}
            </div>
          </div>
        </section>
        <section class="panel stack">
          <h2>Đáp án và lời giải</h2>
          <div>
            ${list
              .map(
                (q) => `
                <details class="list-item review-row">
                  <summary>${tag(perfect(q, r.answers[q.id]) ? 'Đúng' : 'Xem lại', perfect(q, r.answers[q.id]) ? 'good' : 'warn')} ${esc(q.source)}</summary>
                  <div class="stack">
                    ${task(q, r.answers[q.id], true)}
                    ${feedback(q, r.answers[q.id], r.book)}
                  </div>
                </details>
              `
              )
              .join('')}
          </div>
        </section>
      </div>
    </div>
  `;
  window.scrollTo(0, 0);
}

// Khôi phục lượt đang làm và kiểm tra hết giờ.
function resume() {
  try {
    session = JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    localStorage.removeItem(key);
    session = null;
  }
  if (!session) return false;
  if (
    !Array.isArray(session.ids) ||
    !session.ids.length ||
    !session.answers ||
    !Array.isArray(session.flags)
  ) {
    localStorage.removeItem(key);
    session = null;
    return false;
  }
  const mode = params.get('mode');
  if (
    ['lesson', 'chapter', 'grade'].includes(mode) &&
    (mode !== session.mode ||
      ['grade', 'chapterId', 'lessonId'].some(
        (k) => params.get(k) && String(session[k]) !== params.get(k)
      ))
  ) {
    session = null;
    return false;
  }
  questions = session.ids.map((id) => byId('quizQuestions', id)).filter(Boolean);
  if (questions.length !== session.ids.length) {
    localStorage.removeItem(key);
    return false;
  }
  session.index = Math.max(0, Math.min(questions.length - 1, Number(session.index) || 0));
  if (session.end && session.end <= Date.now()) {
    run();
    return true;
  }
  if (params.get('paused') !== '1') {
    run();
    return true;
  }
  main.innerHTML = `
    <div class="wrap within">
      ${heading('Phiên học', 'Bài đang làm', 'Bạn đã trả lời ' + completed() + '/' + questions.length + ' câu. ' + (session.end ? 'Đồng hồ vẫn đang chạy.' : ''))}
      <div class="actions">
        ${btn('Tiếp tục', 'id="resume"', 'play', 'button primary')}
        ${btn('Nộp bài', 'data-finish', 'send')}
      </div>
    </div>
  `;
  if (session.end) {
    const counter = document.createElement('time');
    counter.id = 'timer';
    counter.className = 'clock';
    counter.setAttribute('role', 'timer');
    $('main .actions').before(counter);
    timer = setInterval(tick, 500);
    tick();
  }
  $('#resume')?.addEventListener('click', () => {
    history.replaceState({}, '', '?mode=' + session.mode);
    run();
  });
  return true;
}

export function render() {
  key = 'skn.attempt.' + current().id;
  const ids = new Set(events().map((e) => e.id));
  bank = active('quizQuestions').filter((q) => ids.has(q.relatedEventId));
  on(main, 'click', '[data-tab]', (el) => {
    menu(el.dataset.tab);
    window.scrollTo(0, 0);
  });
  on(main, 'click', '[data-result]', (el) => report(byId('quizResults', el.dataset.result)));
  on(main, 'click', '[data-finish]', confirmFinish);
  on(main, 'click', '#pause', () => {
    saveAttempt();
    location.assign('?paused=1');
  });
  on(main, 'click', '#previous,#next,[data-idx]', (el) => {
    session.index =
      el.dataset.idx !== undefined
        ? Number(el.dataset.idx)
        : session.index + (el.id === 'next' ? 1 : -1);
    saveAttempt();
    paint();
    $('#question').scrollIntoView({ block: 'start' });
  });
  on(main, 'click', '#flag', () => {
    const id = questions[session.index].id;
    session.flags = session.flags.includes(id)
      ? session.flags.filter((v) => v !== id)
      : [...session.flags, id];
    saveAttempt();
    paint();
  });
  on(main, 'change', '[data-answer]', (el) => {
    if (!session || locked) return;
    if (session.end && Date.now() >= session.end) {
      tick();
      return;
    }
    const q = questions[session.index];
    if (q.type === 'tf') {
      const answers = (session.answers[q.id] ||= Array(4).fill(null));
      answers[Number(el.dataset.answer)] = el.value === '1';
    } else session.answers[q.id] = Number(el.value);
    saveAttempt();
    const focus = el.id;
    paint();
    document.getElementById(focus)?.focus({ preventScroll: true });
  });
  if (!resume())
    menu(
      ['lesson', 'chapter', 'grade', 'practice', 'history'].includes(params.get('mode'))
        ? params.get('mode')
        : 'exam'
    );
}
