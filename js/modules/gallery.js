import { photos } from '../photos.js';
import { $, esc, modal, circular, photo, credit, on, btn, pad, icon } from '../ui.js';

export function showPhoto(list, start = 0) {
  const dialog = modal('Kho tư liệu', `<div class="lightbox"></div>`, true);
  let i = start;
  function paint(delta = 0) {
    i = (i+delta+list.length)%list.length;
    $('.lightbox',dialog).innerHTML = `<figure>${photo(list[i],true)}<figcaption>${credit(list[i])}</figcaption></figure>
      <div class="rowline">${circular('Ảnh trước','back','data-step="-1"')}<span aria-live="polite">${pad(i+1)} / ${pad(list.length)}</span>${circular('Ảnh tiếp theo','right','data-step="1"')}</div>`;
    if (delta) $(`[data-step="${delta}"]`,dialog)?.focus();
  }
  paint();
  on(dialog,'click','[data-step]', el => paint(Number(el.dataset.step)));
  dialog.addEventListener('keydown',e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') paint(e.key === 'ArrowLeft' ? -1 : 1);
  });
}
export function gallery(parent, keys = Object.keys(photos), initial = 6) {
  const list = [...new Set(keys)].filter(key=>photos[key]);
  let count = initial;
  function draw() {
    parent.innerHTML = `<header class="rowline"><div class="stack-sm"><div class="eyebrow">Bộ sưu tập · ${pad(list.length)} ảnh</div><h2>Kho tư liệu lịch sử</h2></div></header>
      <div class="grid3">${list.slice(0,count).map((key,i)=>`<figure><button type="button" class="frame" data-photo="${i}" aria-label="Phóng to ${esc(photos[key].caption)}">${photo(key)}<span>${icon('expand')}</span></button><figcaption>${credit(key)}</figcaption></figure>`).join('')}</div>
      ${count < list.length ? `<div class="centered">${btn('Xem thêm tư liệu','data-more','plus')}</div>` : ''}`;
  }
  draw();
  on(parent,'click','[data-photo]',el=>showPhoto(list,Number(el.dataset.photo)));
  on(parent,'click','[data-more]',()=>{ count += 6; draw(); });
}
