// Tiện ích DOM và đường dẫn dùng chung cho các trang.
import { photos } from './photos.js';
import { icon } from './icons.js';
import { active, byId } from './api.js';
import { role, current, roles, dashboard, logout } from './auth.js';
import { festivalBrand, festivalRail, festivalCharm, festivalBadge, festivalButton, setupFestival } from './student-festival.js';
export { icon };
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const page = document.body.dataset.page;
export const root = page === 'index' ? '' : '../';
export const main = $('main');
export const params = new URLSearchParams(location.search);
export const bookNames = {
  KNTT: 'Kết nối tri thức với cuộc sống',
  CTST: 'Chân trời sáng tạo',
  CD: 'Cánh diều'
};
export const books = () =>
  Object.entries(bookNames).filter(([key]) => active('periods').some(p => p.books.includes(key)));
export const events = () =>
  active('events').filter(e => byId('periods', e.periodId)?.status === 'active');
export const esc = value =>
  String(value ?? '').replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
export const fold = s =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replaceAll('đ', 'd');
export const href = name => root + (name === 'index' ? 'index.html' : 'pages/' + name + '.html');
export const go = (name, query = '') => location.assign(href(name) + query);
// Giữ nguyên năm và tháng khi tư liệu không có ngày cụ thể.
export function date(value) {
  if (!value) return 'Chưa có';
  if (value.length < 10) return value.split('-').reverse().join('/');
  const parsed = new Date(value.length === 10 ? value + 'T12:00:00' : value);
  return new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(
    parsed
  );
}

export const today = () =>
  new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
export const pad = n => String(n).padStart(2, '0');
export const val = form => Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
export const link = (url, title, glyph = '', cls = 'button') =>
  `<a class="${cls}" href="${esc(url)}">${esc(title)}${icon(glyph)}</a>`;
export const btn = (title, attr, glyph = '', cls = 'button') =>
  `<button class="${cls}" type="button" ${attr}>${icon(glyph)}${esc(title)}</button>`;
export const circular = (label, glyph, attr) =>
  btn('', `aria-label="${esc(label)}" title="${esc(label)}" ${attr}`, glyph, 'icon-btn');
export const submit = (text = 'Lưu thay đổi', glyph = 'check') =>
  `<button class="button primary" type="submit">${icon(glyph)}${esc(text)}</button>`;
export const heading = (kicker, title, desc = '', actions = '') =>
  `
    <header class="title-row">
      <div class="title-text">
        <div class="eyebrow">
          ${esc(kicker)}
        </div>
        <h1>${esc(title)}</h1>
        ${desc ? `<p>${esc(desc)}</p>` : ''}
      </div>
      ${actions}
    </header>
  `;
export const empty = (
  title = 'Chưa có dữ liệu',
  info = 'Nội dung sẽ xuất hiện tại đây khi có dữ liệu.',
  actions = '',
  glyph = 'archive'
) =>
  `<section class="empty full">${icon(glyph)}<h3>${esc(title)}</h3><p>${esc(info)}</p>${actions}</section>`;
export const tag = (title, type = '') => `<span class="tag ${type}">${esc(title)}</span>`;
export const photo = (key, eager = false) => {
  const item = photos[key] || photos['hoang-thanh'];
  return `<img src="${root}assets/images/${photos[key] ? esc(key) : 'hoang-thanh'}.jpg" width="${item.width}" height="${item.height}" alt="${esc(item.caption)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};
export const credit = key => {
  const p = photos[key];
  return p
    ? `
      <div class="caption">
        ${esc(p.caption)} · ${esc(p.author)} · <a href="${esc(p.source)}" target="_blank" rel="noopener">Wikimedia Commons</a> · <a href="${esc(p.licenseUrl)}" target="_blank" rel="noopener">${esc(p.license)}</a>
      </div>
    `
    : '';
};
export const opts = (list, value = '') =>
  list
    .map(item => {
      const [id, label] = Array.isArray(item) ? item : [item.id, item.title ?? item.name];
      return `<option value="${esc(id)}" ${String(id) === String(value) ? 'selected' : ''}>${esc(label)}</option>`;
    })
    .join('');

// Ghép nhãn với điều khiển qua cùng một mã định danh.
export function field(name, title, value = '', type = 'text', attr = 'required', cls = '') {
  const common = `id="${name}" name="${name}" ${attr}`;
  const control = Array.isArray(type)
    ? `<select ${common}>${opts(type, value)}</select>`
    : type === 'textarea'
      ? `<textarea ${common}>${esc(value)}</textarea>`
      : `<input type="${type}" ${common} value="${esc(value)}">`;
  return `<div class="field ${cls}"><label for="${name}">${esc(title)}</label>${control}</div>`;
}

export const table = (headers, rows) =>
  `
    <div class="table-wrap" tabindex="0" role="region" aria-label="Bảng dữ liệu">
      <table>
        <thead>
          <tr>
            ${headers.map(h => `<th scope="col">${esc(h)}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows.map(row => `<tr>${row.map((c, i) => `<td data-label="${esc(headers[i])}">${c}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;

export function on(parent, event, selector, handler) {
  parent.addEventListener(event, e => {
    const node = e.target.closest(selector);
    if (node && parent.contains(node)) handler(node, e);
  });
}
let snackTimer;

export function toast(message) {
  $('#snack').textContent = message;
  clearTimeout(snackTimer);
  snackTimer = setTimeout(() => {
    $('#snack').textContent = '';
  }, 3800);
}

// Tạo hộp thoại, chuyển tiêu điểm và dọn phần tử khi đóng.
export function modal(title, html, large = false) {
  const dialog = document.createElement('dialog');
  const id = 'dialog-' + $$('dialog').length;
  dialog.className = large ? 'large' : '';
  dialog.setAttribute('aria-labelledby', id);
  dialog.innerHTML = `
    <header class="dialog-head rowline">
      <h2 id="${id}">${esc(title)}</h2>
      ${circular('Đóng', 'close', 'data-close')}
    </header>
    <div class="dialog-body stack">
      ${html}
    </div>
  `;
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  on(dialog, 'click', '[data-close]', () => dialog.close());
  dialog.showModal();
  return dialog;
}

// Chặn nộp lặp và hiển thị lỗi bên cạnh biểu mẫu.
export function formAction(form, handle) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.dataset.busy) return;
    const error = $('.error-text', form) || document.createElement('p');
    error.className = 'error-text';
    error.setAttribute('role', 'alert');
    error.textContent = '';
    if (!error.parentElement) form.append(error);
    const button = e.submitter;
    try {
      form.dataset.busy = 'true';
      if (button) button.disabled = true;
      await handle(val(form), form, button);
    } catch (err) {
      error.textContent = err.message;
      error.scrollIntoView({ block: 'nearest' });
    } finally {
      delete form.dataset.busy;
      if (button) button.disabled = false;
    }
  });
}

export function theme(value) {
  document.documentElement.dataset.theme = value;
  localStorage.setItem('skn.theme', value);
  const control = $('#theme');
  if (control) {
    control.innerHTML = icon(value === 'dark' ? 'sun' : 'moon');
    const label = value === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';
    if (control.classList.contains('access-mode')) control.append(value === 'dark' ? 'Chế độ sáng' : 'Chế độ tối');
    control.title = label;
    control.setAttribute('aria-label', label);
  }
}
const menus = {
  visitor: [
    ['index', 'Trang chủ'],
    ['curriculum', 'Giáo trình'],
    ['visitor-preview', 'Trục thời gian'],
    ['visitor-preview#gallery', 'Kho tư liệu'],
    ['visitor-preview#quiz', 'Ôn thi THPT']
  ],
  student: [
    ['student-dashboard', 'Tổng quan'],
    ['curriculum', 'Giáo trình'],
    ['student-timeline', 'Trục thời gian'],
    ['student-causality', 'Nhân quả'],
    ['student-quiz', 'Ôn thi THPT'],
    ['student-submission', 'Bài tập']
  ],
  teacher: [
    ['teacher-dashboard', 'Tổng quan'],
    ['curriculum', 'Giáo trình'],
    ['teacher-event-manage', 'Sự kiện'],
    ['teacher-timeline-build', 'Trục thời gian'],
    ['teacher-causality-build', 'Nhân quả'],
    ['teacher-assignment', 'Bài tập']
  ],
  admin: [
    ['admin-dashboard', 'Tổng quan'],
    ['curriculum', 'Giáo trình'],
    ['admin-user-management', 'Tài khoản'],
    ['admin-config', 'Cấu hình']
  ]
};

// Dựng điều hướng và chân trang theo vai trò.
export function shell() {
  const me = current();
  const signed = role() !== 'visitor';
  const accessPage = ['login', 'register', 'forgot-password'].includes(page);
  const home = href(dashboard());
  const searchLabel = {
    student: 'Tìm bài học, sự kiện',
    teacher: 'Tìm bài học, sự kiện, bài tập',
    admin: 'Tìm tài khoản, lớp',
    visitor: 'Tìm bài học, sự kiện'
  }[role()];
  document.body.classList.toggle('student-workspace', !accessPage);
  document.body.dataset.workspace = role();
  document.body.style.setProperty('--nav-count', menus[role()].length);
  const reading = (page === 'student-timeline' && params.has('lessonId')) ||
    (['student-timeline', 'visitor-preview'].includes(page) && params.get('view') === 'lessons');
  const coursePath = href(role() === 'student' ? 'student-timeline' : 'visitor-preview') + '?view=lessons';
  const symbols = {
    index: 'landmark',
    'visitor-preview': 'timeline',
    gallery: 'photo',
    quiz: 'quiz',
    dashboard: 'grid',
    curriculum: 'book', timeline: 'timeline',
    causality: 'graph',
    submission: 'file',
    assignment: 'quiz',
    event: 'calendar',
    user: 'users',
    config: 'layers'
  };
  const menu = menus[role()]
    .map(([slug, label]) => {
      const [name, hash] = slug.split('#');
      const symbol = symbols[hash || name] || symbols[name.split('-')[1]];
      const url = name === 'curriculum' ? coursePath : href(name) + (hash ? '#' + hash : '');
      const selected = reading ? name === 'curriculum' : page === name && location.hash === (hash ? '#' + hash : '');
      return `<a href="${url}" aria-label="${esc(label)}" title="${esc(label)}" ${selected ? 'aria-current="page"' : ''}>${icon(symbol)}<span class="student-nav-label">${esc(label)}</span></a>`;
    })
    .join('');
  const account = signed
    ? `
      <a class="icon-btn" aria-label="Thông báo" href="${href('notifications')}">${icon('bell')}</a>
      <div class="account">
        <span class="student-identity"><strong>${esc(me.name)}</strong><small>${esc(roles[role()])}${me.className ? ' · ' + esc(me.className) : ''}</small></span>
        <button id="account-menu" aria-label="Tài khoản" aria-expanded="false" aria-controls="account-list" class="avatar">${esc(
          me.name
            .split(' ')
            .slice(-2)
            .map(s => s[0])
            .join('')
            .toUpperCase()
        )}</button>
        <div id="account-list" class="pop" hidden>
          <header>
            <strong>${esc(me.name)}</strong>
            <small>${roles[role()]}</small>
          </header>
          <a href="${href(dashboard())}">${icon('grid')}Tổng quan</a>
          <a href="${href('profile')}">${icon('user')}Hồ sơ cá nhân</a>
          <a href="${href('settings')}">${icon('settings')}Cài đặt</a>
          <button id="logout">${icon('out')}Đăng xuất</button>
        </div>
      </div>
    `
    : link(href('login'), 'Đăng nhập', 'open', 'button primary');
  $('.mast').innerHTML = accessPage ? `
    <div class="access-topbar">
      <a class="access-logo" href="${home}"><img src="${root}assets/icons/favicon.svg" width="36" height="36" alt="">Sử Ký Số</a>
      <button type="button" id="theme" class="access-mode"></button>
    </div>
  ` : `
    <div class="student-rail">
      ${festivalRail(root)}
      <a class="student-rail-brand" href="${home}" aria-label="Sử Ký Số · Trang chủ" title="Sử Ký Số">${festivalBrand(root)}</a>
      <nav class="site-nav" id="site-nav" aria-label="Điều hướng chính">${menu}</nav>
      ${festivalCharm(root)}
      <div class="student-rail-tools">
        <a href="${href('settings')}" aria-label="Cài đặt" title="Cài đặt" ${page === 'settings' ? 'aria-current="page"' : ''}>${icon('settings')}</a>
        <a href="${home}" aria-label="Trang chủ" title="Trang chủ">${icon('landmark')}</a>
      </div>
    </div>
    <div class="wrap mast-inner">
      <a class="student-topbar-brand" href="${home}">${festivalBrand(root)}<span>Sử Ký Số</span></a>
      <span class="student-topbar-context">${festivalBadge()}</span>
      <form class="student-search" id="student-search" role="search">
        <label class="student-visually-hidden" for="student-search-query">${searchLabel}</label>
        <input id="student-search-query" name="query" type="search" placeholder="${searchLabel}…" maxlength="160" required>
        <button type="submit" aria-label="Tìm kiếm" title="Tìm kiếm">${icon('search')}</button>
      </form>
      <div class="tools">${festivalButton()}${circular('Giao diện', 'moon', 'id="theme"')}${account}</div>
    </div>
  `;
  $('.site-footer').innerHTML = accessPage ? `
    <nav aria-label="Trợ giúp đăng nhập"><a href="${href('visitor-preview')}">Khám phá tư liệu</a><span aria-hidden="true">·</span><a href="${href('settings')}">Cài đặt</a></nav>
  ` : `
    <div class="wrap student-footer-inner"><span>Sử Ký Số · Học lịch sử, hiểu hôm nay</span><a href="${root}docs/image-attributions.md">Nguồn hình ảnh</a><span>CSE122 · BTL-09</span></div>
  `;
  theme(localStorage.getItem('skn.theme') || 'light');
  if (!accessPage) setupFestival(root);
  $('#theme').addEventListener('click', () =>
    theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')
  );
  $('#student-search')?.addEventListener('submit', e => {
    e.preventDefault();
    const query = $('#student-search-query').value.trim();
    if (!query) return;
    const keyword = fold(query);
    const rows = [];
    if (role() !== 'admin') {
      for (const item of active('lessons').filter(l => fold(l.title).includes(keyword))) {
        rows.push({ title: item.title, detail: 'Giáo trình · Lớp ' + item.grade, glyph: 'book',
          url: coursePath + '&lessonId=' + encodeURIComponent(item.id) });
      }
    }
    if (role() === 'admin') {
      for (const user of active('users')) {
        if (!fold([user.name, user.email, user.className].join(' ')).includes(keyword)) continue;
        rows.push({ title: user.name, detail: [roles[user.role], user.className, user.email].filter(Boolean).join(' · '),
          glyph: 'user', url: href('admin-user-management') + '?q=' + encodeURIComponent(user.email) });
      }
    } else {
      for (const event of events()) {
        if (!fold([event.title, event.figures, event.year].join(' ')).includes(keyword)) continue;
        const url = role() === 'teacher'
          ? href('teacher-event-manage') + '?q=' + encodeURIComponent(event.title)
          : href(role() === 'student' ? 'student-timeline' : 'visitor-preview') + '?event=' + encodeURIComponent(event.id);
        rows.push({ title: event.title, detail: 'Sự kiện lịch sử · ' + event.year, url, glyph: 'timeline' });
      }
      if (role() === 'teacher') {
        for (const task of active('assignments')) {
          if (task.teacherId !== me.id || !fold(task.title + ' ' + task.className).includes(keyword)) continue;
          rows.push({ title: task.title, detail: 'Bài tập · ' + task.className, glyph: 'file',
            url: href('teacher-assignment') + '?q=' + encodeURIComponent(task.title) });
        }
      }
    }
    modal('Kết quả tìm kiếm', `
      <p class="sub">${rows.length} kết quả cho “${esc(query)}”</p>
      <div class="student-search-results">${rows.slice(0, 30).map(item => `
        <a class="student-search-result" href="${esc(item.url)}">${icon(item.glyph)}<span><strong>${esc(item.title)}</strong><small>${esc(item.detail)}</small></span>${icon('right')}</a>
      `).join('') || empty('Chưa tìm thấy nội dung', 'Thử một từ khóa khác.', '', 'search')}</div>
      ${rows.length > 30 ? '<p class="small sub">Hiển thị 30 kết quả đầu tiên. Thêm từ khóa để tìm chính xác hơn.</p>' : ''}
    `);
  });
  $('#logout')?.addEventListener('click', () => {
    logout();
    go('index');
  });
  const accountButton = $('#account-menu');
  if (!accountButton) return;
  function toggle(target) {
    const open = target === accountButton && accountButton.getAttribute('aria-expanded') !== 'true';
    accountButton.setAttribute('aria-expanded', String(open));
    $('#account-list').hidden = !open;
  }
  document.addEventListener('click', e => toggle(e.target.closest('#account-menu')));
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.account')) toggle(null);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = $('.mast [aria-expanded=true]');
    toggle(null);
    open?.focus();
  });
}
