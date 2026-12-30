// Đọc học liệu theo khối, chương và bộ sách, lưu tiến độ theo tài khoản.
import {
  $,
  main,
  esc,
  heading,
  field,
  books,
  bookNames,
  icon,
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
import { current, role } from '../auth.js';
import { chaptersFor, lessonsFor } from './curriculum.js';
export function renderLessons() {
  document.title = 'Giáo trình Lịch sử · Sử Ký Số';
  const student = role() === 'student';
  const me = () => current() || { id: 'visitor' };
  const completed = () => me().completedLessonIds || [];
  const first = active('lessons').find(l => l.id === params.get('lessonId'));
  const requestedGrade = Number(params.get('grade'));
  const preferredBook = params.get('book') ?? localStorage.getItem('skn.book.' + me().id);
  let selected = first,
    grade = String(first?.grade || (lessonsFor(requestedGrade).length && requestedGrade) || 10),
    chapter = params.get('chapterId') || '',
    book = Object.hasOwn(bookNames, preferredBook) ? preferredBook : '',
    query = params.get('q') || '';
  if (!chaptersFor(grade).some(c => c.id === chapter) || (first && first.chapterId !== chapter))
    chapter = '';
  main.innerHTML =
    '<div class="wrap within">' +
    heading(
      'Học liệu GDPT 2018',
      'Giáo trình Lịch sử',
      student ? 'Đọc bài, tự kiểm tra và theo dõi tiến độ học tập từ lớp 10 đến lớp 12.' :
        'Chọn bài theo lớp, chương hoặc bộ sách. Nội dung do Sử Ký Số biên soạn.',
      link(href(student ? 'student-timeline' : 'visitor-preview'), 'Trục thời gian', 'timeline', 'button')
    ) +
    `
 <div class="stack-lg">
 <form id="lesson-filters" class="panel course-filters">
 ${field('lesson-query', 'Tìm bài học', query, 'search', 'placeholder="Tên bài, nội dung hoặc mốc…"', 'search')}
 ${field(
   'lesson-grade',
   'Khối lớp',
   grade,
   active('grades').map((g) => [g.number, g.title]),
   ''
 )}
 ${field('lesson-chapter', 'Chương', chapter, [], '')}
 ${field('lesson-book', 'Bộ sách', book, [['', 'Cả ba bộ'], ...books()], '')}
 </form>
 <div class="course-layout">
   <aside class="course-directory panel">
     <div class="rowline">
       <h2>Danh mục bài</h2>
       <span id="lesson-count" class="sub small" aria-live="polite"></span>
     </div>
     <div class="course-progress" ${student ? '' : 'hidden'}>
       <label for="lesson-progress" id="lesson-progress-label"></label>
       <progress id="lesson-progress"></progress>
     </div>
     <nav id="lesson-tree" aria-label="Danh mục giáo trình"></nav>
   </aside>
   <article id="lesson-reader" class="course-reader panel" aria-live="polite"></article>
 </div></div></div>`;
  function readingUrl(lesson, chosenBook = book) {
    const search = new URLSearchParams({ view: 'lessons', grade });
    if (lesson) search.set('lessonId', lesson.id);
    if (chapter) search.set('chapterId', chapter);
    if (chosenBook || localStorage.getItem('skn.book.' + me().id)) search.set('book', chosenBook);
    if (query) search.set('q', query);
    return '?' + search;
  }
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
    const keyword = fold(query.trim());
    return lessonsFor(grade, chapter).filter(l => {
      if (book && !l.textbookRefs[book]) return false;
      if (!keyword) return true;
      return fold([
        l.title, l.summary,
        ...l.sections.flatMap(s => [s.title, ...s.paragraphs]),
        ...l.chronology.flatMap(m => [m.year, m.label, m.detail])
      ].join(' ')).includes(keyword);
    });
  }
  function tree(list) {
    const all = lessonsFor(grade);
    const done = new Set(completed());
    const count = all.filter(l => done.has(l.id)).length;
    $('#lesson-progress').max = all.length || 1;
    $('#lesson-progress').value = count;
    $('#lesson-progress-label').textContent = `Lớp ${grade} · Đã hoàn thành ${count}/${all.length} bài`;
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
                  `<li><button type="button" data-lesson="${l.id}" ${selected?.id === l.id ? 'aria-current="page"' : ''}><span>${String(l.order).padStart(2, '0')}</span><span>${book ? `<small>${esc(l.textbookRefs[book].split(' · ').at(-1))}</small>` : ''}${esc(l.title)}</span>${done.has(l.id) ? '<b aria-label="Đã hoàn thành">✓</b>' : ''}</button></li>`
              )
              .join('')}</ol></details>`
        )
        .join('') || empty('Không tìm thấy bài', 'Thử đổi từ khóa, chương hoặc khối.');
  }
  function read(list) {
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
    const review = l.review || [];
    const sources = [...new Map((l.sources || [])
      .filter(source => /^https:/.test(source.url) && !/vietjack/i.test(source.url))
      .map(source => [source.url, source])).values()];
    const position = list.findIndex(item => item.id === l.id);
    const lessonLink = (item, label, glyph) => item ? `
      <a href="${esc(readingUrl(item))}#lesson-title" data-turn="${esc(item.id)}">
        <span>${icon(glyph)}${label}</span>${esc(item.title)}
      </a>` : '';
    const titles = book ? l.sources.filter(source => source.title.startsWith(book + ' · '))
      .map(source => source.title.slice(book.length + 3)) : [];
    target.innerHTML = `
  <header class="stack">
    <div class="cluster"><span class="tag">Lớp ${l.grade}</span><span class="sub small">${esc(c.title)} · ${l.readingMinutes} phút đọc</span></div>
    <h2 tabindex="-1" id="lesson-title">${esc(l.title)}</h2>
    <p class="intro">${esc(l.summary)}</p>
    <nav class="course-bookmarks" aria-label="Đọc giáo trình theo bộ sách">
      ${refs.map(([b, label]) => `
        <a href="${esc(readingUrl(l, b))}#lesson-text" data-book="${esc(b)}" aria-current="${book === b}">
          <b>${esc(bookNames[b])}</b>
          <span>${esc(label)}</span>
          <span class="course-open">Đọc bài ${icon('arrow')}</span>
        </a>`).join('')}
    </nav>
  </header>
  <figure class="course-figure">${photo(l.image, true)}<figcaption>${credit(l.image)}</figcaption></figure>
  <section class="course-objectives"><span class="eyebrow">Sau bài học</span><h3>Mục tiêu cần đạt</h3><ul>${l.objectives.map((t) => '<li>' + esc(t) + '</li>').join('')}</ul></section>
  <nav class="course-toc" aria-label="Nội dung của bài">${l.sections.map((s, i) => '<a href="#lesson-section-' + i + '">' + String(i + 1).padStart(2, '0') + ' · ' + esc(s.title) + '</a>').join('')}${review.length ? '<a href="#lesson-review">Tự kiểm tra và vận dụng</a>' : ''}<a href="#lesson-references">Nguồn đối chiếu</a></nav>
  <div class="course-prose" id="lesson-text" tabindex="-1">
    ${book ? `<div class="course-edition"><b>${esc(bookNames[book])}</b>
      ${titles.map(title => `<span>${esc(title)}</span>`).join('')}</div>` : ''}
    ${l.sections.map((s, i) => `<section id="lesson-section-${i}"><span class="eyebrow">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.title)}</h3>${s.paragraphs.map((p) => '<p>' + esc(p) + '</p>').join('')}</section>`).join('')}
  ${review.length ? `<section class="course-review" id="lesson-review"><span class="eyebrow">Tự luyện sau bài học</span><h3>Tự kiểm tra và vận dụng</h3><p class="sub small">Thử trả lời trước, sau đó mở từng câu để đối chiếu với gợi ý.</p>${review.map((item, i) => `<details class="course-review-item"><summary><span class="course-review-number" aria-hidden="true">${i + 1}</span><span>${esc(item.question)}</span></summary><div class="course-review-answer"><strong>Gợi ý trả lời</strong><p>${esc(item.answer)}</p></div></details>`).join('')}</section>` : ''}
  <section><h3>Mốc và tư liệu đọc thêm</h3><ol class="course-dates">${l.chronology.map((m) => `<li><strong>${m.year < 0 ? Math.abs(m.year) + ' TCN' : m.year}</strong><div><h4>${esc(m.label)}</h4><p>${esc(m.detail)}</p></div></li>`).join('')}</ol></section>
  <section class="course-source"><span class="eyebrow">Đọc tư liệu</span><blockquote><p>${esc(l.quote.text)}</p><cite>${esc(l.quote.kind === 'adapted' ? 'Lược thuật nội dung theo nguồn · ' : 'Trích ngắn · ')}${esc(l.quote.citation)}</cite></blockquote><p class="small sub">${l.quote.kind === 'adapted' ? 'Đoạn đọc được biên soạn lại để học và đối chiếu, không phải nguyên văn sách giáo khoa.' : 'Đối chiếu đoạn trích với các mốc và kiến thức trong bài.'}</p></section></div>
  <section class="course-references" id="lesson-references"><h3>Nguồn đối chiếu</h3><ul>${sources.map(source => `<li><a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.title)}</a></li>`).join('')}</ul></section>
  ${student ? `<footer class="course-actions stack"><div class="actions">${link(href('student-quiz') + '?mode=lesson&lessonId=' + l.id, 'Làm đề ôn tập của bài này', 'quiz', 'button primary')}${link(href('student-timeline') + '?event=' + l.relatedEventIds[0], 'Xem trên Trục thời gian', 'timeline', 'button')}</div>${btn(done ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành bài học', 'id="complete-lesson" aria-pressed="' + done + '"', 'check', 'button ' + (done ? '' : 'soft'))}<small class="sub" id="lesson-save-status" aria-live="polite">Tiến độ được lưu cho tài khoản đang đăng nhập.</small></footer>` : `
  <div class="actions">
    ${link(href('visitor-preview') + '?event=' + l.relatedEventIds[0], 'Xem trên Trục thời gian', 'timeline', 'button')}
    ${role() === 'visitor' ? link(href('login') + '?next=' + encodeURIComponent('student-timeline' + readingUrl(l)), 'Đăng nhập để lưu tiến độ', 'user', 'button primary') : ''}
  </div>`}
  ${list.length > 1 ? `<nav class="course-turns" aria-label="Chuyển bài trong danh mục">
    ${lessonLink(list[position - 1], 'Bài trước', 'left')}
    ${lessonLink(list[position + 1], 'Bài tiếp theo', 'arrow')}
  </nav>` : ''}`;
    $('#complete-lesson')?.addEventListener('click', async () => {
      const b = $('#complete-lesson');
      const done = completed().includes(l.id);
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
        tree(matches());
        if (b.isConnected) {
          b.setAttribute('aria-pressed', String(!done));
          b.innerHTML = icon('check') + (done ? 'Đánh dấu hoàn thành bài học' : 'Đã hoàn thành bài học');
          b.classList.toggle('soft', done);
          b.disabled = false;
          b.focus({ preventScroll: true });
        }
        toast(done ? 'Đã bỏ đánh dấu hoàn thành.' : 'Đã lưu hoàn thành bài học.');
      } catch (e) {
        toast(e.message);
        b.disabled = false;
      }
    });
  }
  function change({ sync = true, focus = '' } = {}) {
    const list = matches();
    if (!list.some(l => l.id === selected?.id)) selected = list[0];
    if (sync) history.replaceState({}, '', readingUrl(selected) + (focus ? '#' + focus : ''));
    tree(list);
    read(list);
    if (!focus || !selected) return;
    const target = $('#' + focus);
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
  }
  $('#lesson-tree').addEventListener('click', e => {
    const item = e.target.closest('[data-lesson]');
    if (!item) return;
    selected = byId('lessons', item.dataset.lesson);
    change({ focus: 'lesson-title' });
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
  $('#lesson-reader').addEventListener('click', e => {
    const card = e.target.closest('[data-book], [data-turn]');
    if (!card || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (card.dataset.book) {
      book = card.dataset.book;
      $('#lesson-book').value = book;
      change({ focus: 'lesson-text' });
    } else {
      selected = byId('lessons', card.dataset.turn);
      change({ focus: 'lesson-title' });
    }
  });
  chapterOptions();
  change({ sync: false });
}
