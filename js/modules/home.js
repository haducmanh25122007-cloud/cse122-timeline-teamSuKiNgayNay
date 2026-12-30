// Trang chủ và bộ chọn ảnh theo niên đại.
import { active } from '../api.js';
import { festivalBanner } from '../student-festival.js';
import { $, $$, esc, main, root, href, pad, link, photo, circular, icon, events, on, toast } from '../ui.js';
import { milestoneDate, compareMilestones } from './dates.js';
const preview = href('visitor-preview');

export function render() {
  const records = events();
  const featured = ['e16', 'e12', 'e21', 'e20']
    .map(id => records.find(e => e.id === id))
    .filter(Boolean);
  if (!featured.length && records.length) featured.push(records[0]);

  // La bàn niên đại luôn xếp theo năm. Hai nút lật ảnh giữ thứ tự của triển lãm.
  const chronology = featured
    .map((event, index) => ({ event, index }))
    .sort((a, b) => compareMilestones(a.event.date, b.event.date));
  const years = chronology
    .map(({ event, index }) => {
      const label = esc(event.year + ' · ' + event.title);
      const year = `<span>${esc(event.year)}</span><i aria-hidden="true"></i>`;
      return `<button type="button" data-year="${index}" aria-label="${label}" aria-pressed="false">${year}</button>`;
    })
    .join('');
  const lessons = active('lessons');
  const periods = active('periods');
  const topics = periods.map(period => {
    const rows = records.filter(e => e.periodId === period.id);
    const image = period.image || rows[0]?.image;
    const grade = period.grade || rows[0]?.grade || 12;
    const title = (period.short || period.title).replace(/^L(10|11|12) · /, '');
    return `
      <a class="topic" data-topic-grade="${grade}" href="${preview}?period=${encodeURIComponent(period.id)}">
        <div class="guest-thumbnail">${photo(image)}</div>
        <div class="guest-topic-copy">
          <small>Lớp ${grade} · ${rows.length} sự kiện</small>
          <h3>${esc(title)}</h3>
        </div>
        ${icon('right')}
      </a>`;
  }).join('');
  main.innerHTML = `
    <div class="wrap within student-home guest-home">
      <header class="guest-intro">
        <div><h1>Khám phá lịch sử</h1>
          <p>${periods.length} chủ đề · ${records.length} sự kiện lịch sử Việt Nam và thế giới</p>
        </div>
        ${link(preview + '#gallery', 'Kho tư liệu', 'photo', 'guest-link')}
      </header>
      ${festivalBanner(root)}
      <div class="guest-grid">
        <section class="guest-card guest-feature" aria-label="Triển lãm nổi bật" aria-roledescription="Trình chiếu">
          <header class="guest-row"><h2>Dấu mốc nổi bật</h2>
            ${link(preview, 'Trục thời gian', 'right', 'guest-link')}
          </header>
          <div class="guest-feature-media" ${featured.length ? '' : 'hidden'}>
            <div id="hero-image" class="hero-image"></div>
            <div class="guest-counter"><strong id="slide-index">01</strong> / ${pad(featured.length)}</div>
          </div>
          <div class="hero-label" aria-live="polite" aria-atomic="true">Chưa có sự kiện nổi bật.</div>
          <div class="hero-foot" ${featured.length ? '' : 'hidden'}>
            ${circular('Mốc trước', 'back', 'data-hero="-1"')}
            <div class="year-scale" role="group" aria-label="Chọn năm trong triển lãm">${years}</div>
            ${circular('Mốc tiếp theo', 'right', 'data-hero="1"')}
          </div>
        </section>
        <aside class="guest-aside" aria-label="Học và ôn luyện">
          <section class="guest-card guest-study">
            <div class="guest-glyph">${icon('book')}</div>
            <h2>Giáo trình Lịch sử</h2>
            <p>${lessons.length} bài học từ lớp 10 đến lớp 12. Đọc bài và tự kiểm tra. Đăng nhập để lưu tiến độ.</p>
            ${link(preview + '?view=lessons', 'Đọc giáo trình', 'arrow', 'button primary')}
            <div class="guest-signup">Chưa có tài khoản? ${link(href('register'), 'Đăng ký', '', 'guest-link')}</div>
          </section>
          <section class="guest-card guest-quiz">
            <div class="guest-glyph">${icon('quiz')}</div>
            <h2>Ôn thi tốt nghiệp THPT</h2>
            <p>Thử trả lời một câu hỏi và xem lời giải ngay.</p>
            ${link(preview + '#quiz', 'Làm bài thử', 'arrow', 'guest-link')}
          </section>
        </aside>
      </div>
      <section id="topics" class="guest-card">
        <header class="guest-row">
          <h2>Khám phá theo chủ đề</h2>
          <div class="guest-grades" role="group" aria-label="Lọc chủ đề theo lớp">
            ${['', '10', '11', '12'].map(grade => `<button type="button" data-grade="${grade}" aria-pressed="${!grade}">${grade ? 'Lớp ' + grade : 'Tất cả'}</button>`).join('')}
          </div>
        </header>
        <div class="guest-topics">${topics || '<p>Chưa có chủ đề.</p>'}</div>
      </section>
    </div>
  `;
  on(main, 'click', '[data-grade]', button => {
    const grade = button.dataset.grade;
    $$('[data-grade]', main).forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    $$('[data-topic-grade]', main).forEach(item => {
      item.hidden = !!grade && item.dataset.topicGrade !== grade;
    });
  });
  const image = $('#hero-image');
  let i = 0,
    request = 0;

  // Chỉ hiển thị ảnh khi lựa chọn vẫn còn hiệu lực.
  async function slide(delta) {
    if (!featured.length) return;
    const ticket = ++request;
    i = (i + delta + featured.length) % featured.length;
    const e = featured[i];
    if (image.dataset.event === e.id) {
      image.removeAttribute('aria-busy');
      return;
    }
    const picture = document.createElement('picture');
    picture.dataset.picture = e.image;
    const cover = ['dien-bien', 'ba-dinh', 'dinh-doc-lap', 'paris'].includes(e.image)
      ? `<source srcset="assets/exhibit/${e.image}.webp" type="image/webp">`
      : '';
    picture.innerHTML = cover + photo(e.image, true);
    // Giữ ảnh và chú thích cũ cho đến khi ảnh được chọn đã giải mã xong.
    if (image.firstElementChild) {
      image.setAttribute('aria-busy', 'true');
      const img = picture.querySelector('img');
      try {
        await img.decode();
      } catch {
        if (ticket !== request) return;
        picture.querySelector('source')?.remove();
        try {
          await img.decode();
        } catch {
          if (ticket !== request) return;
          image.removeAttribute('aria-busy');
          i = featured.findIndex(item => item.id === image.dataset.event);
          toast('Chưa tải được ảnh tư liệu. Hãy chọn lại mốc.');
          return;
        }
      }
      if (ticket !== request) return;
    }
    image.replaceChildren(picture);
    image.dataset.event = e.id;
    image.removeAttribute('aria-busy');
    $('.hero-label').innerHTML = `
      <a href="${preview}?event=${encodeURIComponent(e.id)}">
        <span>${milestoneDate(e.date)}</span><strong>${esc(e.title)}</strong>${icon('arrow')}
      </a>
      <p>${esc(e.summary)}</p>`;
    $('#slide-index').textContent = pad(i + 1);
    $$('[data-year]').forEach(b =>
      b.setAttribute('aria-pressed', String(Number(b.dataset.year) === i))
    );
  }
  slide(0);
  on(main, 'click', '[data-hero]', el => slide(Number(el.dataset.hero)));
  on(main, 'click', '[data-year]', el => slide(Number(el.dataset.year) - i));
}
