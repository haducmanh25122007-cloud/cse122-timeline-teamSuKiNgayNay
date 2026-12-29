// Đọc học liệu theo khối, chương và bộ sách, lưu tiến độ theo tài khoản.
import {
  $,
  main,
  esc,
  heading,
  field,
  books,
  href,
  link,
  btn,
  photo,
  credit,
  fold,
  empty,
  toast,
  params
} from '../ui.js';
import { active, byId, save } from '../api.js';
import { current } from '../auth.js';
import { chaptersFor, lessonsFor } from './curriculum.js';
export function renderLessons() {
  const requestedGrade = Number(params.get('grade')) || 10;
  const requestedChapter = params.get('chapterId') || '';
  const first =
    byId('lessons', params.get('lessonId')) ||
    lessonsFor(requestedGrade, requestedChapter)[0] ||
    active('lessons')[0];
  let selected = first,
    grade = String(first?.grade || 10),
    chapter = chaptersFor(grade).some((c) => c.id === requestedChapter) ? requestedChapter : '',
    book = params.get('book') || '',
    query = '';
  main.innerHTML =
    '<div class="wrap within">' +
    heading(
      'Học liệu GDPT 2018',
      'Nội dung bài học',
      'Khám phá lịch sử thế giới và Việt Nam qua ba khối lớp.',
      link(href('student-timeline'), 'Trục thời gian', 'timeline', 'button')
    ) +
    `
 <div class="stack-lg"><section class="course-overview panel"><div><span class="eyebrow">Tủ sách lịch sử</span><h2>Hiểu bối cảnh.<br>Kết nối từng dấu mốc.</h2><p>Chọn bộ sách đang học để đối chiếu số bài. Mỗi bài có mục tiêu, kiến thức, tư liệu và đường dẫn ôn tập.</p></div><div class="course-counts"><strong>${active('lessons').length}<small>bài học</small></strong><strong>${active('chapters').length}<small>chương</small></strong><strong>03<small>bộ sách</small></strong></div></section>
 <form id="lesson-filters" class="panel course-filters">
 ${field('lesson-query', 'Tìm bài học', '', 'search', 'placeholder="Tên bài, nội dung hoặc mốc…"', 'search')}
 ${field(
   'lesson-grade',
   'Khối lớp',
   grade,
   active('grades').map((g) => [g.number, g.title]),
   ''
 )}
 ${field('lesson-chapter', 'Chương', chapter, [], '')}
 ${field('lesson-book', 'Bộ sách', book, [['', 'Cả ba bộ'], ...books()], '')}
 </form><div class="course-layout"><aside class="course-directory panel"><div class="rowline"><h2>Danh mục bài</h2><span id="lesson-count" class="sub small" aria-live="polite"></span></div><nav id="lesson-tree" aria-label="Cây bài học"></nav></aside><article id="lesson-reader" class="course-reader panel" aria-live="polite"></article></div></div></div>`;
  const me = () => current();
  const completed = () => me().completedLessonIds || [];
  function chapterOptions() {
    const options = [['', 'Tất cả chương'], ...chaptersFor(grade).map((c) => [c.id, c.title])];
    $('#lesson-chapter').innerHTML = options
      .map(
        ([id, title]) =>
          '<option value="' +
          esc(id) +
          '" ' +
          (chapter === id ? 'selected' : '') +
          '>' +
          esc(title) +
          '</option>'
      )
      .join('');
  }
  function matches() {
    return lessonsFor(grade, chapter).filter(
      (l) =>
        (!book || l.textbookRefs[book]) &&
        fold([l.title, l.summary, ...l.sections.flatMap((s) => s.paragraphs)].join(' ')).includes(
          fold(query)
        )
    );
  }
  function tree() {
    const list = matches();
    $('#lesson-count').textContent = list.length + ' bài';
    const chapters = chaptersFor(grade).filter((c) => list.some((l) => l.chapterId === c.id));
    $('#lesson-tree').innerHTML =
      chapters
        .map(
          (c) =>
            `<details class="course-branch" ${list.some((l) => l.id === selected?.id && l.chapterId === c.id) || chapter === c.id ? 'open' : ''}><summary><span>${esc(c.title)}</span><small>${list.filter((l) => l.chapterId === c.id).length} bài</small></summary><ol>${list
              .filter((l) => l.chapterId === c.id)
              .map(
                (l) =>
                  `<li><button type="button" data-lesson="${l.id}" ${selected?.id === l.id ? 'aria-current="page"' : ''}><span>${String(l.order).padStart(2, '0')}</span><span>${esc(l.title)}</span>${completed().includes(l.id) ? '<b aria-label="Đã hoàn thành">✓</b>' : ''}</button></li>`
              )
              .join('')}</ol></details>`
        )
        .join('') || empty('Không tìm thấy bài', 'Thử đổi từ khóa, chương hoặc khối.');
  }
  function read() {
    const target = $('#lesson-reader');
    if (!selected) {
      target.innerHTML = empty(
        'Chọn một bài học',
        'Các bài phù hợp xuất hiện ở danh mục bên cạnh.'
      );
      return;
    }
    const l = selected,
      c = byId('chapters', l.chapterId),
      done = completed().includes(l.id);
    const refs = Object.entries(l.textbookRefs);
    target.innerHTML = `<header class="stack"><div class="cluster"><span class="tag">Lớp ${l.grade}</span><span class="sub small">${esc(c.title)} · Khoảng ${l.readingMinutes} phút đọc</span></div><h2 tabindex="-1" id="lesson-title">${esc(l.title)}</h2><p class="intro">${esc(l.summary)}</p><div class="course-bookmarks">${refs.map(([b, label]) => `<a href="${esc(l.textbookSources[b])}" target="_blank" rel="noopener"><b>${esc(b === 'CD' ? 'Cánh diều' : b)}</b><span>${esc(label)}</span></a>`).join('')}</div></header>
  <figure class="course-figure">${photo(l.image, true)}<figcaption>${credit(l.image)}</figcaption></figure>
  <section class="course-objectives"><span class="eyebrow">Sau bài học</span><h3>Mục tiêu cần đạt</h3><ul>${l.objectives.map((t) => '<li>' + esc(t) + '</li>').join('')}</ul></section>
  <nav class="course-toc" aria-label="Nội dung của bài">${l.sections.map((s, i) => '<a href="#lesson-section-' + i + '">' + String(i + 1).padStart(2, '0') + ' · ' + esc(s.title) + '</a>').join('')}</nav>
  <div class="course-prose">${l.sections.map((s, i) => `<section id="lesson-section-${i}"><span class="eyebrow">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.title)}</h3>${s.paragraphs.map((p) => '<p>' + esc(p) + '</p>').join('')}</section>`).join('')}
  <section><h3>Mốc và tư liệu đọc thêm</h3><ol class="course-dates">${l.chronology.map((m) => `<li><strong>${m.year < 0 ? Math.abs(m.year) + ' TCN' : m.year}</strong><div><h4>${esc(m.label)}</h4><p>${esc(m.detail)}</p></div></li>`).join('')}</ol></section>
  <section class="course-source"><span class="eyebrow">Đọc tư liệu</span><blockquote><p>${esc(l.quote.text)}</p><cite>${esc(l.quote.kind === 'adapted' ? 'Lược thuật nội dung theo nguồn · ' : 'Trích ngắn · ')}<a href="${esc(l.quote.url)}" target="_blank" rel="noopener">${esc(l.quote.citation)}</a></cite></blockquote><p class="small sub">${l.quote.kind === 'adapted' ? 'Đoạn đọc được biên soạn lại để học và đối chiếu, không phải nguyên văn sách giáo khoa.' : 'Xem nguồn để đọc đầy đủ ngữ cảnh của đoạn trích.'}</p></section></div>
  <footer class="course-actions stack"><div class="actions">${link(href('student-quiz') + '?mode=lesson&lessonId=' + l.id, 'Làm đề ôn tập của bài này', 'quiz', 'button primary')}${link(href('student-timeline') + '?event=' + l.relatedEventIds[0], 'Xem trên Trục thời gian', 'timeline', 'button')}</div>${btn(done ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành bài học', 'id="complete-lesson" aria-pressed="' + done + '"', 'check', 'button ' + (done ? '' : 'soft'))}<small class="sub" id="lesson-save-status" aria-live="polite">Tiến độ được lưu cho tài khoản đang đăng nhập.</small></footer>`;
    $('#complete-lesson').addEventListener('click', async () => {
      const b = $('#complete-lesson');
      b.disabled = true;
      try {
        const ids = completed();
        await save(
          'users',
          {
            completedLessonIds: done ? ids.filter((x) => x !== l.id) : [...new Set([...ids, l.id])]
          },
          me().id
        );
        tree();
        read();
        $('#complete-lesson').focus({ preventScroll: true });
        toast(done ? 'Đã bỏ đánh dấu hoàn thành.' : 'Đã lưu hoàn thành bài học.');
      } catch (e) {
        toast(e.message);
        b.disabled = false;
      }
    });
  }
  function change() {
    const list = matches();
    if (!list.some((l) => l.id === selected?.id)) selected = list[0];
    tree();
    read();
  }
  $('#lesson-tree').addEventListener('click', (e) => {
    const b = e.target.closest('[data-lesson]');
    if (!b) return;
    selected = byId('lessons', b.dataset.lesson);
    history.replaceState(
      {},
      '',
      '?view=lessons&lessonId=' + selected.id + (book ? '&book=' + book : '')
    );
    tree();
    read();
    if (innerWidth < 900)
      $('#lesson-title').scrollIntoView({ behavior: 'instant', block: 'start' });
    $('#lesson-title').focus({ preventScroll: true });
  });
  $('#lesson-filters').addEventListener('submit', (e) => e.preventDefault());
  $('#lesson-grade').addEventListener('change', (e) => {
    grade = e.target.value;
    chapter = '';
    chapterOptions();
    change();
  });
  $('#lesson-chapter').addEventListener('change', (e) => {
    chapter = e.target.value;
    change();
  });
  $('#lesson-book').addEventListener('change', (e) => {
    book = e.target.value;
    change();
  });
  $('#lesson-query').addEventListener('input', (e) => {
    query = e.target.value;
    change();
  });
  chapterOptions();
  tree();
  read();
}
