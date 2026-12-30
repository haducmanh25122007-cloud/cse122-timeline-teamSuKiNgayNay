// Tổng quan học liệu và các bài đang chờ chấm.
import { href, esc, link, icon, date, events } from '../ui.js';
import { current } from '../auth.js';
import { db, active, byId } from '../api.js';
import { staffHome, shortcuts } from './staff-home.js';

export function render() {
  const me = current();
  const tasks = active('assignments').filter(a => a.teacherId === me.id);
  const submissions = db.submissions.filter(s => tasks.some(a => a.id === s.assignmentId));
  const pending = submissions.filter(s => s.status === 'submitted')
    .sort((a, b) => (a.submittedAt || '').localeCompare(b.submittedAt || ''));
  const items = events();
  const assignments = href('teacher-assignment');
  const actions = shortcuts([
    [href('teacher-event-manage'), 'Quản lý sự kiện', 'calendar'],
    [href('teacher-timeline-build'), 'Dựng trục thời gian', 'timeline'],
    [href('teacher-causality-build'), 'Nối quan hệ', 'graph'],
    [assignments, 'Giao và chấm bài', 'quiz'],
    [assignments + '?tab=bank', 'Ngân hàng câu hỏi', 'book']
  ]);
  const grading = `<section class="home-card staff-pending">
    <header class="home-card-head"><h2>Bài nộp chờ chấm</h2>
      ${link(assignments + '?tab=grade', 'Xem tất cả', 'right', 'home-more')}
    </header>
    ${pending.slice(0, 4).map(s => `
      <a class="task home-task" href="${assignments}?grade=${encodeURIComponent(s.id)}">
        <span class="home-task-icon">${icon('file')}</span>
        <span class="home-task-copy"><strong>${esc(byId('users', s.userId)?.name || 'Học sinh')}</strong>
          <small>${esc(byId('assignments', s.assignmentId)?.title)}</small></span>
        <span class="staff-date">${date(s.submittedAt)}</span>${icon('right')}
      </a>`).join('') || `<div class="home-empty">${icon('check')}<strong>Đã chấm hết bài</strong><p>Chưa có bài nộp mới.</p></div>`}
    ${pending.length > 4 ? link(assignments + '?tab=grade', 'Xem thêm ' + (pending.length - 4) + ' bài', 'right', 'home-more') : ''}
  </section>`;
  staffHome({
    title: 'Phòng giáo viên' + (me.className ? ' · Lớp ' + me.className : ''),
    summary: pending.length ? 'Bạn có ' + pending.length + ' bài nộp chờ chấm' : 'Bạn đã chấm hết bài nộp',
    stats: [
      ['Sự kiện', items.length, 'calendar'],
      ['Trục thời gian', active('timelines').length, 'timeline'],
      ['Bài đã giao', tasks.length, 'file'],
      ['Chờ chấm', pending.length, 'quiz']
    ],
    columns: grading + actions,
    feature: ['GIẢNG DẠY', 'Giao bài cho lớp', 'Chọn lớp, soạn yêu cầu và đặt hạn nộp cho học sinh.',
      assignments + '?new=1', 'Giao bài mới', 'school'],
    submissions,
    topics: {
      title: 'Học liệu theo chủ đề', items, unit: 'mốc', detail: items.length + ' sự kiện',
      url: href('teacher-event-manage'), label: 'Xem kho sự kiện'
    }
  });
}
