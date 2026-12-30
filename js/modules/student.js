// Tổng hợp bài tập, học liệu và tiến độ của học sinh.
import { active, db } from '../api.js';
import { current } from '../auth.js';
import { esc, main, href, date, link, photo, icon, events, today } from '../ui.js';
import { ring } from './charts.js';
import { festivalBanner } from '../student-festival.js';

export function render() {
  const me = current();
  const learned = me.learned || [];
  const completedLessons = me.completedLessonIds || [];
  const list = events();
  const lessons = active('lessons');
  const complete = list.filter(e => learned.includes(e.id));
  const results = db.quizResults
    .filter(r => r.userId === me.id && r.mode === 'exam')
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const assignments = active('assignments')
    .filter(a => a.className === me.className)
    .sort((a, b) => a.due.localeCompare(b.due));
  const submitted = a => db.submissions.some(
    s => s.assignmentId === a.id && s.userId === me.id && s.status !== 'draft'
  );
  const tasks = assignments.filter(a => !submitted(a));
  const sent = assignments.filter(submitted);
  const next = list.find(e => !learned.includes(e.id) && e.periodId === 'p3' && e.grade === 12) ||
    list.find(e => !learned.includes(e.id)) || list[0];
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Chào buổi sáng' :
    now.getHours() < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  const dayLabel = new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long', day: '2-digit', month: '2-digit'
  }).format(now);
  const grade = Number(String(me.className || '').match(/^(10|11|12)/)?.[0]) || 12;
  const grades = [...new Set(lessons.map(l => l.grade))]
    .sort((a, b) => Number(b === grade) - Number(a === grade) || b - a);
  const progress = list.length ? Math.round(complete.length * 100 / list.length) : 0;
  const taskRows = (rows, done = false) => rows.slice(0, 3).map(a => `
    <a class="home-task" href="${href('student-submission')}?assignment=${encodeURIComponent(a.id)}">
      <span class="home-task-icon ${done ? 'is-done' : ''}">${icon(done ? 'check' : 'file')}</span>
      <span class="home-task-copy"><strong>${esc(a.title)}</strong>
        <small>Hạn nộp · ${date(a.due)}</small></span>
      <span class="home-task-state ${done ? 'is-done' : a.due < today() ? 'is-late' : ''}">
        ${done ? 'Đã nộp' : a.due < today() ? 'Quá hạn' : 'Cần làm'}
      </span>${icon('right')}
    </a>`).join('') || `
      <div class="home-empty">${icon(done ? 'archive' : 'check')}
        <strong>${done ? 'Chưa có bài đã nộp' : 'Bạn đã làm hết bài được giao'}</strong>
        <p>${done ? 'Bài làm đã gửi sẽ xuất hiện ở đây.' : 'Dành một chút thời gian khám phá bài học mới nhé.'}</p>
      </div>`;

  main.innerHTML = `
    <div class="wrap within student-home">
      <header class="home-greeting">
        <div><h1>${greeting}, ${esc(me.name.split(' ').at(-1))}!</h1>
          <p>${esc(dayLabel)}<span aria-hidden="true"> · </span>${tasks.length ? `Bạn có ${tasks.length} bài tập cần hoàn thành` : 'Bạn đã xong hết bài, tiếp tục khám phá nhé'}</p>
        </div>
        <span class="home-class">${icon('school')}${me.className ? 'Lớp ' + esc(me.className) : 'Không gian tự học'}</span>
      </header>
      ${festivalBanner('../')}
      <div class="home-layout">
        <div class="home-primary">
          <div class="home-top-grid">
            <section class="home-card home-tasks" aria-labelledby="home-tasks-title">
              <header class="home-card-head"><h2 id="home-tasks-title">Hôm nay cần làm</h2>
                ${link(href('student-submission'), 'Tất cả', 'right', 'home-more')}
              </header>
              <div class="home-task-tabs" role="tablist" aria-label="Trạng thái bài tập">
                <button type="button" role="tab" id="home-pending-tab" aria-selected="true" aria-controls="home-pending" data-task-view="pending">Chưa nộp <span>${tasks.length}</span></button>
                <button type="button" role="tab" id="home-sent-tab" aria-selected="false" aria-controls="home-sent" tabindex="-1" data-task-view="sent">Đã nộp <span>${sent.length}</span></button>
              </div>
              <div id="home-pending" role="tabpanel" aria-labelledby="home-pending-tab">${taskRows(tasks)}</div>
              <div id="home-sent" role="tabpanel" aria-labelledby="home-sent-tab" hidden>${taskRows(sent, true)}</div>
              <a class="home-task-footer" href="${href('student-submission')}">${icon('calendar')}<span>${tasks.length ? 'Xem lịch và chi tiết bài tập' : 'Theo dõi bài tập của lớp'}</span>${icon('right')}</a>
            </section>
            <section class="home-card home-self-study" aria-labelledby="home-study-title">
              <header><span class="home-overline">Mỗi ngày, một điều mới</span><h2 id="home-study-title">Tự học thôi!</h2>
                <p>Ôn lịch sử theo nhịp học của riêng bạn.</p></header>
              <ol class="home-study-steps">
                <li><span>1</span><div><strong>Chọn khối lớp</strong><small>Kiến thức lớp 10, 11 và 12</small></div></li>
                <li><span>2</span><div><strong>Khám phá bài học</strong><small>Theo chương và bộ sách của bạn</small></div></li>
                <li><span>3</span><div><strong>Luyện tập ngay</strong><small>Củng cố kiến thức qua từng câu hỏi</small></div></li>
              </ol>
              <svg class="home-study-art" viewBox="0 0 150 165" aria-hidden="true" focusable="false">
                <circle cx="95" cy="66" r="53" fill="#eeedff"/>
                <g transform="rotate(-7 70 125)"><rect x="13" y="126" width="108" height="20" rx="5" fill="#3c46b9"/><path d="M25 132h89v8H25z" fill="#fff"/>
                <rect x="8" y="104" width="104" height="19" rx="4" fill="#40b89c"/><path d="M18 110h87v7H18z" fill="#fff"/>
                <rect x="20" y="84" width="97" height="17" rx="4" fill="#ffc35c"/><path d="M30 89h80v7H30z" fill="#fff"/></g>
                <g transform="rotate(11 102 74)"><rect x="67" y="30" width="61" height="85" rx="8" fill="#fff" stroke="#dadcf1" stroke-width="3"/><rect x="84" y="24" width="28" height="13" rx="5" fill="#bfc5e9"/><path d="M80 52h35M80 65h28M80 78h19" stroke="#c6cce6" stroke-width="4" stroke-linecap="round"/><circle cx="112" cy="100" r="15" fill="#43b994"/><path d="m105 100 5 5 9-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>
                <path d="M34 46v10m-5-5h10M133 125v8m-4-4h8" stroke="#aba5e7" stroke-width="3" stroke-linecap="round"/><circle cx="27" cy="70" r="4" fill="#f6ce77"/>
              </svg>
              ${link(href('student-timeline') + '?view=lessons&grade=' + grade, 'Bắt đầu học', 'arrow', 'button primary home-study-start')}
            </section>
          </div>
          <section class="home-card home-continue" aria-labelledby="home-continue-title">
            <header class="home-card-head"><div><h2 id="home-continue-title">Tiếp tục học</h2><p>Hành trình lịch sử đang chờ bạn khám phá.</p></div>
              ${link(href('student-timeline') + '?view=lessons', 'Xem giáo trình', 'right', 'home-more')}
            </header>
            <div class="home-course-grid">
              ${grades.map(g => {
                const rows = lessons.filter(l => l.grade === g).sort((a, b) => a.order - b.order);
                const done = rows.filter(l => completedLessons.includes(l.id)).length;
                const lesson = rows.find(l => !completedLessons.includes(l.id)) || rows[0];
                const pct = Math.round(done * 100 / rows.length);
                return `<a class="home-course" href="${href('student-timeline')}?view=lessons&grade=${g}&lessonId=${encodeURIComponent(lesson.id)}">
                  <div class="home-course-image">${photo(lesson.image)}<span>Lịch sử ${g}</span><i aria-hidden="true">${icon('play')}</i></div>
                  <div class="home-course-body"><small>LỚP ${g} · ${rows.length} BÀI HỌC</small><h3>${esc(lesson.title)}</h3>
                    <div class="home-course-progress" role="progressbar" aria-label="Tiến độ bài học lớp ${g}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
                    <div class="home-course-meta"><span>${done}/${rows.length} bài đã học</span><strong>${pct}%</strong></div>
                  </div></a>`;
              }).join('') || '<p class="home-empty">Chưa có bài học. Nội dung sẽ xuất hiện khi được bổ sung.</p>'}
            </div>
          </section>
          ${next ? `<section class="home-card home-event">
            <div class="home-event-image">${photo(next.image)}</div>
            <div class="home-event-copy"><span class="home-overline">Mốc lịch sử tiếp theo</span>
              <h2>${esc(next.title)}</h2><p>${esc(next.summary)}</p>
              ${link(href('student-timeline') + '?event=' + encodeURIComponent(next.id), 'Khám phá trên trục thời gian', 'arrow', 'home-more')}
            </div></section>` : ''}
          <a class="home-connections" href="${href('student-causality')}"><span class="home-connection-icon">${icon('graph')}</span>
            <span><strong>Kết nối những dấu mốc</strong><small>Hiểu nguyên nhân, diễn biến và ý nghĩa qua sơ đồ nhân quả.</small></span>${icon('arrow')}
          </a>
        </div>
        <aside class="home-aside" aria-label="Ôn tập và tiến độ">
          <section class="home-quiz-promo"><span class="home-promo-kicker">${icon('award')}ÔN TẬP MỖI NGÀY</span>
            <span class="home-quiz-tet-label">KHAI XUÂN</span>
            <h2>Tự tin hơn<br>qua từng đề thi.</h2><p>Luyện tập lịch sử, sẵn sàng cho kỳ thi THPT.</p>
            ${link(href('student-quiz'), 'Vào phòng ôn tập', 'play', 'button home-quiz-start')}
            <span class="home-quiz-atmosphere" aria-hidden="true">
              <img class="home-quiz-peach" src="../assets/icons/tet-peach.svg" width="250" height="180" alt="">
              <svg class="home-quiz-sparkles" viewBox="0 0 100 130" focusable="false">
                <g class="home-quiz-star"><path d="m20 9 2.6 7.4L30 19l-7.4 2.6L20 29l-2.6-7.4L10 19l7.4-2.6Z" fill="#ffe3a1"/></g>
                <g class="home-quiz-star"><path d="m86 45 1.8 5.2L93 52l-5.2 1.8L86 59l-1.8-5.2L79 52l5.2-1.8Z" fill="#ffe9b5"/></g>
                <g class="home-quiz-star"><path d="m15 104 2.1 5.9L23 112l-5.9 2.1L15 120l-2.1-5.9L7 112l5.9-2.1Z" fill="#ffd479"/></g>
                <g class="home-quiz-star"><circle cx="70" cy="10" r="2" fill="#fff0cc"/><circle cx="86" cy="102" r="1.8" fill="#ffdb83"/></g>
              </svg>
            </span>
            <span class="home-quiz-mark" aria-hidden="true">?</span>
          </section>
          <section class="home-card home-progress" aria-labelledby="home-progress-title">
            <header class="home-card-head"><h2 id="home-progress-title">Tiến độ của bạn</h2>${icon('chart')}</header>
            <div class="home-progress-overview">${ring(progress)}<div><strong>${complete.length}<span> / ${list.length}</span></strong>
              <p>mốc lịch sử đã học</p><span class="home-progress-note">Cứ từng bước, bạn nhé!</span></div></div>
            <div class="home-stats" aria-label="Số liệu nổi bật">
              ${[
                ['Bài đã học', completedLessons.filter(id => lessons.some(l => l.id === id)).length, 'book'],
                ['Lượt thi thử', results.length, 'quiz'],
                ['Điểm gần nhất', results.length ? results[0].score + '/10' : '—', 'award'],
                ['Bài cần nộp', tasks.length, 'file']
              ].map(([label, value, glyph]) => `<div class="kpi home-stat">${icon(glyph)}<strong>${esc(value)}</strong><span>${label}</span></div>`).join('')}
            </div>
            ${link(href('student-timeline'), 'Xem hành trình học tập', 'right', 'home-progress-link')}
          </section>
          <section class="home-card home-results" aria-labelledby="home-results-title">
            <header class="home-card-head"><h2 id="home-results-title">Điểm thi gần đây</h2>${icon('quiz')}</header>
            ${results.slice(0, 3).map(r => `<div class="home-result"><span class="home-result-icon">${icon('file')}</span>
              <div><strong>Thi thử THPT</strong><small>${date(r.createdAt)}</small></div><b>${esc(r.score)}<small>/10</small></b></div>`).join('') ||
              '<p class="home-result-empty">Điểm số sẽ xuất hiện sau lần thi thử đầu tiên của bạn.</p>'}
            ${link(href('student-quiz') + '?mode=history', 'Lịch sử làm bài', 'right', 'home-more')}
          </section>
          <p class="home-note">${icon('book')}Hiểu quá khứ, vững bước tương lai.</p>
        </aside>
      </div>
    </div>`;

  const tabs = [...main.querySelectorAll('[data-task-view]')];
  function selectTab(tab) {
    for (const button of tabs) {
      const selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    }
  }
  for (const tab of tabs) {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const nextTab = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1) :
        tabs[(tabs.indexOf(tab) + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      selectTab(nextTab);
      nextTab.focus();
    });
  }
}
