// Trang trí Tết dùng chung; chuyển động chạy bằng CSS, có thể tạm dừng.
const blossom = `<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><g fill="currentColor"><ellipse cx="20" cy="11" rx="6.5" ry="9"/><ellipse cx="20" cy="11" rx="6.5" ry="9" transform="rotate(72 20 20)"/><ellipse cx="20" cy="11" rx="6.5" ry="9" transform="rotate(144 20 20)"/><ellipse cx="20" cy="11" rx="6.5" ry="9" transform="rotate(216 20 20)"/><ellipse cx="20" cy="11" rx="6.5" ry="9" transform="rotate(288 20 20)"/></g><circle cx="20" cy="20" r="4.5" fill="#be4536"/><circle cx="20" cy="20" r="2" fill="#ffe9a0"/></svg>`;

export function festivalBrand(root) {
  return `<span class="student-brand-emblem" aria-hidden="true">
    <span class="student-brand-orbit"></span>
    <img src="${root}assets/icons/seal.svg" width="42" height="42" alt="">
    <span class="student-brand-sheen"></span>
  </span>`;
}

export function festivalRail(root) {
  return `<div class="tet-rail-scene" aria-hidden="true">
    <img class="tet-rail-branch" src="${root}assets/icons/tet-branch.svg" width="250" height="180" alt="">
    <span class="tet-rail-flower tet-rail-flower-one">${blossom}</span>
    <span class="tet-rail-flower tet-rail-flower-two">${blossom}</span>
    <span class="tet-rail-flower tet-rail-flower-three">${blossom}</span>
    ${Array.from({ length: 9 }, (_, i) => `<i class="tet-petal" style="--petal-x:${25 + (i * 13) % 35}%;--petal-duration:${12 + i % 5 * 2}s;--petal-delay:-${i * 2.7}s;--petal-drift:${i % 2 ? -17 : 17}px;--petal-size:${4 + i % 3}px"></i>`).join('')}
    <span class="tet-spark tet-spark-one"></span><span class="tet-spark tet-spark-two"></span><span class="tet-spark tet-spark-three"></span>
  </div>`;
}

export function festivalCharm(root) {
  return `<div class="tet-rail-charm" aria-hidden="true">
    <img src="${root}assets/icons/tet-lantern.svg" width="100" height="180" alt="">
    <span>AN KHANG</span>
  </div>`;
}

export function festivalBadge() {
  return `<span class="tet-topbar-badge">${blossom}<span>Tết an khang</span><i aria-hidden="true"></i></span>`;
}

export function festivalButton() {
  return `<button class="icon-btn tet-motion-toggle" type="button" id="tet-motion" aria-label="Tạm dừng hiệu ứng Tết" title="Tạm dừng hiệu ứng Tết" aria-pressed="true">${blossom}</button>`;
}

export function festivalBanner(root) {
  return `<section class="tet-welcome" aria-label="Lời chúc xuân">
    <img class="tet-welcome-branch" src="${root}assets/icons/tet-branch.svg" width="250" height="180" alt="" aria-hidden="true">
    <img class="tet-welcome-peach" src="${root}assets/icons/tet-peach.svg" width="250" height="180" alt="" aria-hidden="true">
    <div class="tet-welcome-copy"><span class="tet-welcome-kicker">CHÀO XUÂN MỚI</span>
      <h2>Tết an khang, mở trang sử mới.</h2><p>Gom tri thức, đón lộc xuân. Chúc bạn một năm học nhiều khởi sắc!</p>
    </div>
    <img class="tet-welcome-gifts" src="${root}assets/icons/tet-gifts.svg" width="220" height="160" alt="" aria-hidden="true">
    <img class="tet-welcome-lantern" src="${root}assets/icons/tet-lantern.svg" width="100" height="180" alt="" aria-hidden="true">
    <span class="tet-welcome-blossom" aria-hidden="true">${blossom}</span>
  </section>`;
}

function festivalRain(root) {
  return `<div class="tet-falling-scene" aria-hidden="true" inert>
    ${Array.from({ length: 8 }, (_, i) => `<img class="tet-falling-envelope" src="${root}assets/icons/tet-envelope.svg" width="40" height="58" alt="" style="--fall-x:${6 + i * 12}%;--fall-size:${19 + i % 3 * 3}px;--fall-duration:${15 + i % 4 * 2}s;--fall-delay:-${1.5 + i * 2.3}s;--fall-drift:${i % 2 ? -28 : 28}px;--fall-tilt:${i % 2 ? -16 : 16}deg">`).join('')}
    ${Array.from({ length: 6 }, (_, i) => `<span class="tet-falling-petal" style="--fall-x:${12 + i * 16}%;--fall-size:${5 + i % 3}px;--fall-duration:${18 + i % 3 * 3}s;--fall-delay:-${4 + i * 3.7}s;--fall-drift:${i % 2 ? 34 : -34}px;--fall-tilt:${i % 2 ? 75 : -75}deg"></span>`).join('')}
  </div>`;
}

export function setupFestival(root) {
  const button = document.getElementById('tet-motion');
  if (!button) return;
  if (!document.querySelector('.tet-falling-scene')) document.body.insertAdjacentHTML('beforeend', festivalRain(root));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let enabled = localStorage.getItem('skn.tet.motion') !== 'paused';
  function update() {
    const running = enabled && !reduced.matches;
    document.body.dataset.festivalMotion = running ? 'running' : 'paused';
    button.setAttribute('aria-pressed', String(running));
    const label = reduced.matches ? 'Hiệu ứng Tết đang giảm chuyển động theo thiết bị' :
      running ? 'Tạm dừng hiệu ứng Tết' : 'Bật hiệu ứng Tết';
    button.setAttribute('aria-label', label);
    button.title = label;
  }
  button.addEventListener('click', () => {
    enabled = !enabled;
    localStorage.setItem('skn.tet.motion', enabled ? 'running' : 'paused');
    update();
  });
  reduced.addEventListener('change', update);
  update();
}
