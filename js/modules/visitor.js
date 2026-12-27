import { active, byId } from '../api.js';
import { role, dashboard } from '../auth.js';
import { $, $$, esc, main, page, params, href, pad, link, btn, photo, circular, icon, credit, events, on, empty } from '../ui.js';
import { gallery, showPhoto } from './gallery.js';
import { milestoneDate } from './dates.js';
const preview = href('visitor-preview');

function home() {
  const records = events();
  const featured = ['e16','e12','e21','e20'].map(id => records.find(e=>e.id===id)).filter(Boolean);
  if (!featured.length && records.length) featured.push(records[0]);
  const signed = role() !== 'visitor';
  main.innerHTML = `<section class="hero" aria-label="Triển lãm nổi bật">
    <div id="hero-image" class="hero-image"></div><div class="halo" aria-hidden="true"></div>
    <div class="wrap hero-layout">
      <div class="hero-copy"><div class="eyebrow">Bảo tàng lịch sử tương tác</div>
      <h1>Dòng chảy<br><em>lịch sử Việt Nam</em></h1>
      <p>Khám phá những dấu mốc làm nên lịch sử qua trục thời gian, ảnh tư liệu và sơ đồ nhân quả.</p>
      <div class="actions">${link(role()==='student' ? href('student-timeline') : preview,'Khám phá ngay','arrow','button primary')}
      ${link(signed ? href(dashboard()) : href('register'), signed ? 'Vào không gian của tôi' : 'Tạo tài khoản','','button secondary')}</div></div>
      <div class="hero-controls">${circular('Mốc trước','back','data-hero="-1"')}${circular('Mốc tiếp theo','right','data-hero="1"')}<span class="counter" id="slide-index">01</span><span class="counter-line"><i></i></span><span>${pad(featured.length)}</span></div>
      <div class="hero-label" aria-live="polite"></div>
    </div></section>
    <section class="wrap block-section stack-lg" id="topics"><header class="rowline"><div class="stack-sm"><div class="eyebrow">Chương trình Lịch sử 12</div><h2>Khám phá theo chủ đề</h2></div>
      ${link(preview,'Tất cả sự kiện','arrow','text-link')}</header>
      <div class="grid3 topic-grid">${active('periods').map((p,i) => `<a class="topic" href="${preview}?period=${esc(p.id)}"><div class="frame">${photo(p.image || records.find(e=>e.periodId===p.id)?.image)}<span class="topic-no">Chủ đề ${pad(i+1)}</span></div>
      <div class="topic-body"><div class="rowline"><h3>${esc(p.short || p.title)}</h3>${icon('arrow')}</div><p>${esc(p.description)}</p></div></a>`).join('')}</div></section>
    <section class="wrap learn-band"><div><div class="eyebrow">Góc ôn luyện</div><h2>Sẵn sàng cho kỳ thi tốt nghiệp?</h2><p>Thử sức với đề Lịch sử trong 50 phút và xem lại từng lời giải.</p></div>${link(signed && role()==='student' ? href('student-quiz') : preview+'#quiz','Làm bài thử','arrow','button primary')}</section>`;
  let i=0;
  function slide(delta) {
    if (!featured.length) { $('.hero-controls').hidden = true; return; }
    i = (i+delta+featured.length)%featured.length;
    const e = featured[i];
    $('#hero-image').innerHTML = photo(e.image,true);
    $('.hero-label').innerHTML = `<a href="${preview}?event=${esc(e.id)}"><span>${milestoneDate(e.date)}</span><strong>${esc(e.title)}</strong>${icon('arrow')}</a>`;
    $('#slide-index').textContent = pad(i+1);
    $('.counter-line i').style.width = ((i+1)/featured.length*100)+'%';
  }
  slide(0); on(main,'click','[data-hero]',el=>slide(Number(el.dataset.hero)));
}
function explore() {
  const all = events().sort((a,b)=>a.date.localeCompare(b.date));
  let period = params.get('period') || '';
  let selected = all.find(e=>e.id===params.get('event')) || all.find(e=>e.periodId===period) || all.find(e=>e.id==='e16') || all[0];
  const test = active('quizQuestions').find(q=>q.id==='q25-I-01');
  main.innerHTML = `<div class="wrap within stack-lg"><header class="stack-sm"><div class="eyebrow">Không gian mở</div><h1>Khám phá trục thời gian</h1><p class="sub">Chọn một chủ đề rồi mở từng mốc để đọc câu chuyện đằng sau bức ảnh.</p></header>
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
