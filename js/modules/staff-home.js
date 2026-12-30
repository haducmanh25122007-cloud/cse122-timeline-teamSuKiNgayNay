// Bố cục chung của phòng giáo viên và trang quản trị.
import { active } from '../api.js';
import { current } from '../auth.js';
import { esc, icon, link, main, root } from '../ui.js';
import { festivalBanner } from '../student-festival.js';
import { kpis, ring } from './charts.js';

export function shortcuts(items) {
  return `<section class="home-card staff-shortcuts">
    <header class="home-card-head"><h2>Thao tác nhanh</h2>${icon('grid')}</header>
    ${items.map(([url, title, glyph]) => `
      <a class="home-task" href="${esc(url)}">
        <span class="home-task-icon">${icon(glyph)}</span>
        <span class="home-task-copy"><strong>${esc(title)}</strong></span>${icon('right')}
      </a>`).join('')}
  </section>`;
}

// Thanh ngang bằng HTML để tên chủ đề dài tự xuống dòng trên điện thoại.
export function distribution(rows, unit, total) {
  const max = Math.max(1, total ?? Math.max(...rows.map(([, n]) => n)));
  return `<ul class="staff-bars">${rows.map(([title, count]) => `
    <li><span>${esc(title)}</span><strong>${count} ${esc(unit)}</strong>
      <span aria-hidden="true" class="home-course-progress"><span style="width:${100 * count / max}%"></span></span>
    </li>`).join('')}</ul>`;
}

export function staffHome({ title, summary, stats, columns, feature, submissions, topics, extra = '' }) {
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Chào buổi sáng' : now.getHours() < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  const day = new Intl.DateTimeFormat('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit' }).format(now);
  const results = submissions.filter(s => s.status !== 'draft');
  const graded = results.filter(s => s.status === 'graded').length;
  const periods = active('periods');
  const counts = periods.map(p => [p.short || p.title, topics.items.filter(item => item.periodId === p.id).length]);
  const [kicker, heading, text, url, label, glyph] = feature;
  main.innerHTML = `
    <div class="wrap within student-home staff-home">
      <header class="home-greeting">
        <div><h1>${greeting}, ${esc(current().name.trim().split(' ').at(-1))}!</h1>
          <p>${esc(day)} · ${esc(summary)}</p></div>
        <span class="home-class">${icon(glyph)}${esc(title)}</span>
      </header>
      ${festivalBanner(root)}
      <div class="home-layout">
        <div class="home-primary">
          ${kpis(stats)}
          <div class="home-top-grid">${columns}</div>
        </div>
        <aside class="home-aside">
          <section class="home-quiz-promo">
            <span class="home-promo-kicker">${icon('spark')}${esc(kicker)}</span>
            <h2>${esc(heading)}</h2>
            <p>${esc(text)}</p>
            <span class="home-quiz-mark" aria-hidden="true">${icon(glyph)}</span>
            ${link(url, label, 'arrow', 'button home-quiz-start')}
          </section>
          <section class="home-card staff-grading">
            <header class="home-card-head"><h2>Tiến độ chấm bài</h2>${icon('chart')}</header>
            <div class="home-progress-overview">
              ${ring(Math.round(graded * 100 / Math.max(results.length, 1)))}
              <div><strong>${graded} <span>/ ${results.length}</span></strong>
                <p>${results.length ? 'Bài đã trả điểm' : 'Chưa có bài nộp'}</p></div>
            </div>
          </section>
        </aside>
      </div>
      <section class="home-card staff-topics">
        <header class="home-card-head"><div><h2>${esc(topics.title)}</h2>
          <p>${periods.length} chủ đề · ${esc(topics.detail)}</p></div>
          ${link(topics.url, topics.label, 'right', 'home-more')}
        </header>
        ${counts.length ? distribution(counts, topics.unit) : '<p class="sub">Chưa có chủ đề đang hoạt động.</p>'}
      </section>
      ${extra}
    </div>`;
}
