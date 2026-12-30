// Thống kê tài khoản, học liệu và hoạt động gần đây.
import { href, esc, link, empty, date, events, table, icon } from '../ui.js';
import { roles } from '../auth.js';
import { db, active, byId, isRemote, usingFallback } from '../api.js';
import { staffHome, shortcuts, distribution } from './staff-home.js';

export const roleOptions = Object.entries(roles).filter(([r]) => r !== 'visitor');
export const connection = () =>
  isRemote() ? 'API trực tuyến' : usingFallback() ? 'Dữ liệu dự phòng' : 'Bộ nhớ trình duyệt';

export function render() {
  const list = active('users');
  const questions = active('quizQuestions');
  const log = JSON.parse(localStorage.getItem('skn.log') || '[]').slice(0, 6);
  const config = href('admin-config');
  const users = href('admin-user-management');
  const actions = shortcuts([
    [users, 'Quản lý tài khoản', 'users'],
    [config + '?tab=periods', 'Chủ đề và giai đoạn', 'timeline'],
    [config + '?tab=books', 'Bộ sách giáo khoa', 'book'],
    [config + '?tab=api', 'API và dữ liệu', 'layers']
  ]);
  const roleCounts = roleOptions.map(([key, name]) => [name, list.filter(u => u.role === key).length]);
  const accounts = `<section class="home-card staff-roles">
    <header class="home-card-head"><h2>Phân bố vai trò</h2>
      ${link(users, 'Quản lý', 'right', 'home-more')}
    </header>
    ${distribution(roleCounts, 'người', list.length)}
    <div class="staff-source">${icon('layers')}${esc(connection())}</div>
  </section>`;
  const history = `<section class="home-card staff-history">
    <header class="home-card-head"><h2>Hoạt động trên thiết bị</h2>
      <small class="sub">${log.length} thao tác gần đây</small>
    </header>
    ${log.length ? table(
      ['Thời gian', 'Tài khoản', 'Hoạt động', 'Nội dung'],
      log.map(r => [
        date(r.date) + ' · ' + new Date(r.date).toLocaleTimeString('vi-VN'),
        esc(byId('users', r.user)?.name || 'Khách'), esc(r.action), esc(r.label)
      ])
    ) : empty('Chưa có thao tác', 'Các lần đăng nhập và lưu thay đổi trên thiết bị sẽ được ghi tại đây.')}
  </section>`;
  staffHome({
    title: 'Tổng quan quản trị',
    summary: list.length + ' tài khoản đang hoạt động',
    stats: [
      ['Tài khoản hoạt động', list.length, 'users'],
      ['Sự kiện', events().length, 'timeline'],
      ['Câu hỏi', questions.length, 'quiz'],
      ['Bài nộp', db.submissions.filter(s => s.status !== 'draft').length, 'file']
    ],
    columns: accounts + actions,
    feature: ['QUẢN TRỊ', 'Cấu hình hệ thống', 'Quản lý các chủ đề, bộ sách và nguồn dữ liệu.',
      config, 'Mở cấu hình', 'settings'],
    submissions: db.submissions,
    topics: {
      title: 'Kho học liệu', items: questions, unit: 'câu',
      detail: active('timelines').length + ' trục thời gian · ' + active('causalityLinks').length + ' liên kết nhân quả',
      url: config + '?tab=periods', label: 'Quản lý chủ đề'
    },
    extra: history
  });
}
