// Dùng chung bố cục và trường nhập cho các biểu mẫu tài khoản.
import { dashboard, login, allowed } from '../auth.js';
import { main, href, go, params, esc, link, field } from '../ui.js';

function access(title, intro, html) {
  main.innerHTML = `
    <section class="auth-box" aria-labelledby="access-title">
      <header>
        <h1 id="access-title">${esc(title)}</h1>
        ${intro ? `<p class="sub">${esc(intro)}</p>` : ''}
      </header>
      ${html}
    </section>
  `;
}
const email = () =>
  field(
    'email',
    'Email',
    '',
    'email',
    'required autocomplete="email" maxlength="130" placeholder="ban@example.com"'
  );
const password = (label = 'Mật khẩu', name = 'password', autofill = 'current-password') =>
  field(
    name,
    label,
    '',
    'password',
    `required minlength="8" maxlength="96" autocomplete="${autofill}" placeholder="Từ 8 ký tự"`
  );
const loginLink = link(href('login'), 'Đăng nhập', 'arrow', 'text-link');

// Quay về trang được yêu cầu nếu tài khoản có quyền truy cập.
function redirect(user) {
  login(user.id);
  const next = params.get('next') || '';
  const [name, query] = next.split('?');
  if (/^(?:(?:student|teacher|admin)-[a-z-]+|profile|notifications)$/.test(name) && allowed(name))
    go(name, query ? '?' + query : '');
  else go(dashboard());
}

export { access, email, password, loginLink, redirect };
