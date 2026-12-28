import { active, byId } from '../api.js';
import { role, dashboard } from '../auth.js';
import { $, $$, esc, main, page, params, href, pad, link, btn, photo, circular, icon, credit, events, on, empty, heading, toast } from '../ui.js';
import { gallery, showPhoto } from './gallery.js';
import { milestoneDate } from './dates.js';
const preview = href('visitor-preview');

function home() {
  const records = events();
  const featured = ['e16','e12','e21','e20'].map(id => records.find(e=>e.id===id)).filter(Boolean);
  if (!featured.length && records.length) featured.push(records[0]);
  const signed = role() !== 'visitor';
  // La bàn niên đại luôn xếp theo năm. Hai nút lật ảnh giữ thứ tự của triển lãm.
  const chronology = featured.map((event,index)=>({event,index})).sort((a,b)=>a.event.date.localeCompare(b.event.date));
  const years = chronology.map(({event,index})=>`<button type="button" data-year="${index}" aria-label="${esc(event.year+' · '+event.title)}" aria-pressed="false"><span>${esc(event.year)}</span><i aria-hidden="true"></i></button>`).join('');
  main.innerHTML = `<section class="hero" aria-label="Triển lãm nổi bật" aria-roledescription="Trình chiếu">
    <div id="hero-image" class="hero-image"></div><div class="halo" aria-hidden="true"></div>
    <div class="wrap hero-layout">
      <div class="hero-copy"><div class="eyebrow">Bảo tàng lịch sử tương tác</div>
        <h1>Dòng chảy<br>lịch sử Việt Nam</h1>
        <p>Khám phá những dấu mốc làm nên lịch sử qua trục thời gian, ảnh tư liệu và sơ đồ nhân quả.</p>
        <div class="actions">${link(role()==='student' ? href('student-timeline') : preview,'Khám phá ngay','arrow','button primary')}
          ${link(signed ? href(dashboard()) : href('register'), signed ? 'Vào không gian của tôi' : 'Tạo tài khoản','','button secondary')}</div>
      </div>
      <div class="hero-label" aria-live="polite" aria-atomic="true"></div>
      <div class="hero-foot" ${featured.length ? '' : 'hidden'}>
        <div class="hero-controls">${circular('Mốc trước','back','data-hero="-1"')}${circular('Mốc tiếp theo','right','data-hero="1"')}
          <div class="counter"><strong id="slide-index">01</strong><span>/</span>${pad(featured.length)}</div>
        </div>
        <div class="year-scale" role="group" aria-label="Chọn năm trong triển lãm">${years}</div>
        <a href="#topics" class="scroll-cue" aria-label="Cuộn đến các chủ đề">${icon('down')}</a>
      </div>
    </div></section>
    <section class="wrap block-section stack-lg" id="topics"><header class="rowline"><div class="stack-sm"><div class="eyebrow">Chương trình Lịch sử 12</div><h2>Khám phá theo chủ đề</h2></div>
      ${link(preview,'Tất cả sự kiện','arrow','text-link')}</header>
      <div class="topic-grid">${active('periods').map((p,i) => `<a class="topic" href="${preview}?period=${esc(p.id)}"><div class="frame">${photo(p.image || records.find(e=>e.periodId===p.id)?.image)}<span class="topic-no">Chủ đề ${pad(i+1)}</span></div>
      <div class="topic-body"><div class="rowline"><h3>${esc(p.short || p.title)}</h3>${icon('open')}</div><p>${esc(p.description)}</p></div></a>`).join('')}</div></section>
    <section class="wrap learn-band"><div><div class="eyebrow">Góc ôn luyện</div><h2>Sẵn sàng cho kỳ thi tốt nghiệp?</h2><p>Thử sức với đề Lịch sử trong 50 phút và xem lại từng lời giải.</p></div>${link(signed && role()==='student' ? href('student-quiz') : preview+'#quiz','Làm bài thử','arrow','button primary')}</section>`;
  const image = $('#hero-image');
  let i = 0, request = 0;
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
    const cover = ['dien-bien','ba-dinh','dinh-doc-lap','paris'].includes(e.image)
      ? `<source srcset="assets/exhibit/${e.image}.webp" type="image/webp">` : '';
    picture.innerHTML = cover + photo(e.image, true);
    // Giữ ảnh và chú thích cũ cho đến khi ảnh được chọn đã giải mã xong.
    if (image.firstElementChild) {
      image.setAttribute('aria-busy', 'true');
      const img = picture.querySelector('img');
      try { await img.decode(); }
      catch {
        if (ticket !== request) return;
        picture.querySelector('source')?.remove();
        try { await img.decode(); }
        catch {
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
    $('.hero-label').innerHTML = `<a href="${preview}?event=${esc(e.id)}"><span>${milestoneDate(e.date)}</span><strong>${esc(e.title)}</strong>${icon('open')}</a>`;
    $('#slide-index').textContent = pad(i+1);
    $$('[data-year]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.year)===i)));
  }
  slide(0);
  on(main,'click','[data-hero]',el=>slide(Number(el.dataset.hero)));
  on(main,'click','[data-year]',el=>slide(Number(el.dataset.year)-i));
}
function explore() {
  const all = events().sort((a,b)=>a.date.localeCompare(b.date));
  let period = params.get('period') || '';
  let selected = all.find(e=>e.id===params.get('event')) || all.find(e=>e.periodId===period) || all.find(e=>e.id==='e16') || all[0];
  const test = active('quizQuestions').find(q=>q.id==='q25-I-01');
  main.innerHTML = `<div class="wrap within stack-lg">${heading('Không gian mở','Khám phá trục thời gian','Chọn một chủ đề rồi mở từng mốc để đọc câu chuyện đằng sau bức ảnh.')}
    <nav class="cluster" id="periods" aria-label="Chủ đề">${[['','Tất cả'],...active('periods').map(p=>[p.id,p.short])].map(([id,title]) => btn(title,`data-period="${esc(id)}"`,'','pill')).join('')}</nav>
    <section class="split"><div class="preview-list" aria-label="Dòng thời gian"></div><article class="panel stack preview-detail"></article></section>
    <section id="gallery" class="block-section divider stack-lg"></section>
    <section id="quiz" class="panel grid2"><div class="stack"><div class="eyebrow">Ôn thi tốt nghiệp THPT</div><h2>Thử sức với một câu hỏi</h2><p class="sub">Đăng nhập bằng tài khoản học sinh để làm trọn đề, lưu kết quả và luyện lại câu sai.</p><div>${link(role()==='student'?href('student-quiz'):href('login')+'?next=student-quiz','Vào phòng thi','arrow','button primary')}</div></div>
    <div id="sample" class="stack-sm">${test ? `<small class="red">${esc(test.source)}</small><strong>${esc(test.question)}</strong>${test.options.map((o,i)=>btn('ABCD'[i]+'. '+o,`data-sample="${i}"`)).join('')}<p role="status" class="sub small"></p>` : ''}</div></section></div>`;
  function draw() {
    const list = all.filter(e=>!period || period===e.periodId);
    $$('#periods button').forEach(b=>b.setAttribute('aria-pressed',String(period===b.dataset.period)));
    $('.preview-list').innerHTML = list.map(e=>`<button type="button" class="preview-row" data-event="${esc(e.id)}" aria-pressed="${selected===e}"><span>${e.year}</span>${esc(e.title)}</button>`).join('');
    const e=selected;
    $('.preview-detail').innerHTML = e && list.length ? `<button class="frame" data-open aria-label="Xem ảnh lớn">${photo(e.image,true)}</button><div class="stack-sm"><div class="eyebrow">${milestoneDate(e.date)}</div><h2>${esc(e.title)}</h2><p>${esc(e.summary)}</p><p>${esc(e.detail)}</p><p class="notice">${esc(e.meaning)}</p>${credit(e.image)}${e.photoNote?'<small class="sub">'+esc(e.photoNote)+'</small>':''}</div><div>${link(role()==='student'?href('student-timeline')+'?event='+e.id:href('login')+'?next='+encodeURIComponent('student-timeline?event='+e.id),'Học trên trục thời gian','arrow','text-link')}</div>` : empty('Chưa có mốc cho chủ đề này');
    const target = $('.preview-row[aria-pressed=true]');
    if (target) $('.preview-list').scrollTop=target.offsetTop-80;
  }
  draw();
  on(main,'click','[data-period]',b=>{ period=b.dataset.period; selected=all.find(e=>!period || e.periodId===period); draw(); });
  on(main,'click','[data-event]',b=>{ selected=byId('events',b.dataset.event); draw(); if (innerWidth<1021) $('.preview-detail').scrollIntoView({block:'start'}); });
  on(main,'click','[data-open]',()=>showPhoto([selected.image]));
  on(main,'click','[data-sample]',b=>{ $$('#sample button').forEach(a=>a.setAttribute('aria-pressed',String(a===b))); $('#sample p').textContent=(Number(b.dataset.sample)===test.answer?'Chính xác. ':'Chưa đúng. ')+test.explanation; });
  gallery($('#gallery'));
}
export function render() { if (page==='index') home(); else explore(); }
