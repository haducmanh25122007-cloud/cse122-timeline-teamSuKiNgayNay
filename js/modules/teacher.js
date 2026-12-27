import { $, $$, main, page, params, href, esc, heading, link, btn, field, on, empty, icon, tag, date, events, table, photo, bookNames, toast, modal, fold, today, pad } from '../ui.js';
import { current } from '../auth.js';
import { db, active, byId, save, uid } from '../api.js';
import { kpis, bars } from './charts.js';
import { graph, edges, cycle, trace } from './graph.js';
import { summarize, note } from './assistant.js';
import { archiveButton, connectArchive, editor, editButton, manageList, periodTable, photoList, status, tabs } from './manage.js';
import { assignmentPage } from './teacher-assignment.js';
const eventOptions=()=>events().sort((a,b)=>a.date.localeCompare(b.date)).map(e=>[e.id,e.year+' · '+e.title]);
const eventName=id=>byId('events',id)?.title || 'Mốc đã lưu trữ';
function dashboard() {
  const me=current(),tasks=active('assignments').filter(a=>a.teacherId===me.id);
  const pending=db.submissions.filter(s=>s.status==='submitted' && tasks.some(a=>a.id===s.assignmentId));
  const actions=[['teacher-event-manage','Quản lý sự kiện','calendar'],['teacher-timeline-build','Dựng trục thời gian','timeline'],['teacher-causality-build','Nối quan hệ','graph'],['teacher-assignment','Giao và chấm bài','quiz']];
  main.innerHTML=`<div class="wrap within">${heading('Không gian giảng dạy','Phòng giáo viên',me.name+' · Lớp '+(me.className||'chưa phân công'),link(href('teacher-assignment')+'?new=1','Giao bài mới','plus','button primary'))}<div class="stack-lg">
    ${kpis([['Sự kiện',events().length,'calendar'],['Trục thời gian',active('timelines').length,'timeline'],['Bài đã giao',tasks.length,'file'],['Chờ chấm',pending.length,'quiz']])}
    <div class="dash-grid"><section class="panel stack"><header class="rowline"><h2>Bài nộp chờ chấm</h2>${link(href('teacher-assignment')+'?tab=grade','Xem tất cả','arrow','text-link')}</header><div>${pending.map(s=>`<a class="task list-item rowline" href="${href('teacher-assignment')}?grade=${s.id}"><div class="grow"><strong>${esc(byId('users',s.userId)?.name)}</strong><p class="sub small">${esc(byId('assignments',s.assignmentId)?.title)}</p></div>${tag(date(s.submittedAt))}${icon('right')}</a>`).join('')||empty('Đã chấm hết bài','Chưa có bài nộp mới.')}</div><h3>Thao tác nhanh</h3><div class="grid2 quick-links">${actions.map(([n,t,i])=>link(href(n),t,i)).join('')}</div></section>
    <section class="panel stack"><h2>Học liệu theo chủ đề</h2>${bars(active('periods').map(p=>[p.short,events().filter(e=>e.periodId===p.id).length]),'Số mốc theo chủ đề',Math.max(1,...active('periods').map(p=>events().filter(e=>e.periodId===p.id).length)),' mốc')}${link(href('teacher-event-manage'),'Xem kho sự kiện','arrow','text-link')}</section></div>
    </div></div>`;
}
function eventEditor(row,after) {
  const e=row||{};
  const d=editor(e.id?'Chỉnh sửa sự kiện':'Thêm sự kiện',`<div class="grid2">
    ${field('title','Tên sự kiện',e.title,'text','required maxlength="125"','full')}
    ${field('date','Thời điểm (YYYY, YYYY-MM hoặc YYYY-MM-DD)',e.date,'text','required placeholder="1954-05-07"')}
    ${field('periodId','Chủ đề',e.periodId,active('periods').map(p=>[p.id,p.short]))}
    ${field('figures','Nhân vật và lực lượng',e.figures,'text','required maxlength="240"')}
    ${field('image','Ảnh từ kho tư liệu',e.image,photoList())}
    ${field('photoNote','Bối cảnh của ảnh (nếu cần)',e.photoNote,'text','maxlength="350"','full')}
    <div class="full cluster">${btn('Tóm tắt bằng AI','id="suggest"','spark','button mini')}</div>
    ${field('summary','Tóm tắt',e.summary,'textarea','required maxlength="1300"','full')}
    ${field('detail','Diễn biến',e.detail,'textarea','required maxlength="6000"')}
    ${field('meaning','Ý nghĩa',e.meaning,'textarea','required maxlength="2100"')}
    <div class="grid3 full">${Object.entries(bookNames).map(([code,title])=>field(code,title,e.textbookRefs?.[code],'text','required maxlength="90" placeholder="Lịch sử 12 · Bài 7"')).join('')}</div></div>`,async v=>{
    if(!/^\d{4}(-\d{2}(-\d{2})?)?$/.test(v.date))throw Error('Thời điểm không đúng định dạng.');
    const expanded=v.date.length===4?v.date+'-01-01':v.date.length===7?v.date+'-01':v.date;
    if(!Number.isFinite(Date.parse(expanded))||new Date(expanded).toISOString().slice(0,10)!==expanded)throw Error('Ngày không tồn tại.');
    const {KNTT,CTST,CD,...data}=v;
    if(db.events.some(x=>x.id!==e.id && x.date===v.date && fold(x.title)===fold(v.title)))throw Error('Đã có sự kiện trùng tên và thời điểm.');
    await save('events',{...data,year:Number(v.date.slice(0,4)),grade:Number(KNTT.match(/\b(10|11|12)\b/)?.[0]||12),textbookRefs:{KNTT,CTST,CD}},e.id);
  },{large:true,after});
  $('#suggest',d).addEventListener('click',()=>summarize({id:e.id||'draft',summary:$('#summary',d).value,detail:$('#detail',d).value,meaning:$('#meaning',d).value},v=>{$('#summary',d).value=v;}));
}
function eventPage() {
  main.innerHTML=`<div class="wrap within">${heading('Học liệu','Quản lý sự kiện','Biên soạn nội dung và đối chiếu từng mốc với ba bộ sách.')}<div class="stack"><nav id="tabs" class="cluster" aria-label="Loại học liệu"></nav><section id="tool"></section></div></div>`;
  tabs($('#tabs'),[['events','Sự kiện'],['periods','Chủ đề và giai đoạn']],'events',(id,root)=>{
    if(id==='periods'){periodTable(root);return;}
    manageList(root,{
      extra:field('filter-period','Chủ đề','',[['','Mọi chủ đề'],...db.periods.map(p=>[p.id,p.short])],''),
      get:()=>db.events.filter(e=>!$('#filter-period').value||e.periodId===$('#filter-period').value).sort((a,b)=>b.date.localeCompare(a.date)),
      add:'Thêm sự kiện',search:e=>[e.title,e.figures,e.year].join(' '),edit:eventEditor,
      render:list=>table(['Thời điểm','Sự kiện','Chủ đề','Thao tác'],list.map(e=>[date(e.date),`<div class="flex record-name">${photo(e.image)}<strong>${esc(e.title)}</strong></div>`,esc(byId('periods',e.periodId)?.short),`<div class="actions">${editButton(e.id)}${archiveButton(e,'events')}</div>`]))
    });
  });
}
function timelinePage() {
  main.innerHTML=`<div class="wrap within">${heading('Biên tập học liệu','Dựng trục thời gian','Dùng mũi tên để thay đổi thứ tự. Bản xem trước tự làm mới theo từng thao tác.',btn('Tạo trục mới','id="new-route"','plus','button primary'))}
    <div class="stack-lg"><div class="builder"><section class="panel stack" id="route-form"></section><aside class="panel stack" id="live" aria-live="polite"></aside></div>
    <section class="panel stack"><h2>Danh sách trục</h2><div id="routes"></div></section></div></div>`;
  let item,ids;
  function renderRoutes(){
    $('#routes').innerHTML=table(['Tên trục','Mốc','Trạng thái','Thao tác'],db.timelines.map(t=>[esc(t.title),t.eventIds.length,status(t),`<div class="actions">${editButton(t.id)}${archiveButton(t,'timelines')}</div>`]));
  }
  function preview() {
    const present=events();
    $('#choose-event').innerHTML=present.filter(e=>!ids.includes(e.id)).sort((a,b)=>a.date.localeCompare(b.date)).map(e=>`<option value="${esc(e.id)}">${e.year} · ${esc(e.title)}</option>`).join('');
    $('#add-event').disabled=!$('#choose-event').value;
    $('#route-order').innerHTML=ids.map((id,i)=>`<div class="rowline list-item"><div class="grow"><small class="red">${pad(i+1)} · ${byId('events',id)?.year}</small><p>${esc(eventName(id))} ${present.some(e=>e.id===id)?'':tag('Ẩn')}</p></div><div class="cluster">${[['up','Lên',!i],['down','Xuống',i===ids.length-1],['close','Bỏ mốc',false]].map(([k,s,disabled])=>btn('',`aria-label="${s} ${i+1}" data-move="${k}" data-index="${i}" ${disabled?'disabled':''}`,k,'icon-btn')).join('')}</div></div>`).join('');
    $('#live').innerHTML=`<div class="eyebrow">Xem trước trực tiếp</div><h2>${esc($('#route-title').value || 'Trục mới')}</h2><p class="sub">${esc($('#route-description').value)}</p><div class="preview-route">${ids.map(id=>present.find(e=>e.id===id)).filter(Boolean).map(e=>`<article class="route-stop"><span class="serif red">${e.year}</span>${photo(e.image)}<div class="grow"><strong>${esc(e.title)}</strong><p class="sub small">${esc(e.summary)}</p></div></article>`).join('')||empty('Chưa có mốc','Hãy thêm sự kiện đầu tiên.')}</div>`;
  }
  function edit(t) {
    item=t; ids=t?[...t.eventIds]:[];
    $('#route-form').innerHTML=`<h2>${t?'Chỉnh sửa trục':'Tạo trục mới'}</h2><form id="route-editor" class="stack">
      ${field('route-title','Tên trục',t?.title,'text','required maxlength="110"')}${field('route-description','Giới thiệu',t?.description,'textarea','required maxlength="420"')}
      <div class="filters">${field('choose-event','Chọn sự kiện','',[],'')}${btn('Thêm mốc','id="add-event"','plus')}</div>
      <div class="rowline"><strong>Sắp xếp mốc</strong>${btn('Theo niên đại','id="sort-route"','calendar','button mini')}</div>
      <div id="route-order"></div><div class="error-text" role="alert"></div><button type="submit" class="button primary">Lưu trục thời gian</button></form>`;
    $('#route-editor').addEventListener('input',e=>{if(e.target.id!=='choose-event')preview();});
    $('#route-editor').addEventListener('submit',async e=>{
      e.preventDefault(); const title=$('#route-title').value.trim(),description=$('#route-description').value.trim();
      if(!ids.length || !title || !description){$('.error-text').textContent='Cần tên, giới thiệu và tối thiểu một mốc.';return;}
      const submitter=e.submitter;submitter.disabled=true;
      try { const t=await save('timelines',{title,description,eventIds:ids,periodId:byId('events',ids[0]).periodId,teacherId:current().id},item?.id);renderRoutes();edit(t);toast('Đã lưu trục thời gian.'); }
      catch(err){$('.error-text').textContent=err.message;submitter.disabled=false;}
    });
    preview();
  }
  on(main,'click','#add-event',()=>{const id=$('#choose-event').value;if(id&&!ids.includes(id))ids.push(id);preview();});
  on(main,'click','#new-route',()=>edit(null));
  on(main,'click','[data-edit]',el=>{edit(byId('timelines',el.dataset.edit));$('#route-form').scrollIntoView();});
  on(main,'click','#sort-route',()=>{ids.sort((a,b)=>byId('events',a).date.localeCompare(byId('events',b).date));preview();});
  on(main,'click','[data-move]',el=>{const i=Number(el.dataset.index);const move=el.dataset.move;
    if(move==='close')ids.splice(i,1);else{const j=i+(move==='up'?-1:1);[ids[i],ids[j]]=[ids[j],ids[i]];}preview();});
  connectArchive(main,renderRoutes);renderRoutes();edit(active('timelines')[2]||active('timelines')[0]);
}
function causalityPage() {
  main.innerHTML=`<div class="wrap within">${heading('Biên tập học liệu','Dựng sơ đồ nhân quả','Chọn hai mốc, đặt tên quan hệ và giải thích cơ chế tác động.',btn('Tạo liên kết','id="new-link"','plus','button primary'))}
    <div class="stack-lg"><div class="split"><section class="panel stack" id="link-form"></section><aside class="panel stack"><div class="eyebrow">Xem trước trực tiếp</div><div id="draft-graph"></div><p class="notice" id="draft-text"></p></aside></div>
    <section class="panel stack"><div class="rowline"><h2>Quan hệ đã tạo</h2>${field('link-status','Hiển thị','active',[['active','Đang dùng'],['archived','Đã lưu trữ']])}</div><div id="saved-links"></div></section></div></div>`;
  let row;
  function list() {
    const rows=db.causalityLinks.filter(c=>c.status===$('#link-status').value);
    $('#saved-links').innerHTML=rows.length?table(['Nguyên nhân','Quan hệ','Kết quả','Thao tác'],rows.map(c=>[esc(eventName(c.fromEventId)),tag(c.label),esc(eventName(c.toEventId)),`<div class="actions">${editButton(c.id)}${archiveButton(c,'causalityLinks')}</div>`])):empty('Chưa có liên kết');
  }
  function values(){return Object.fromEntries([...new FormData($('#edge-editor'))].map(([k,v])=>[k,v.trim()]));}
  function check(v) {
    const a=v.fromEventId,b=v.toEventId,rest=active('causalityLinks').filter(c=>c.id!==row?.id);
    if(!a || !b)return 'Cần hai mốc để nối.';
    if(cycle(a,b,rest))return 'Liên kết tạo vòng lặp. Hãy chọn mốc khác.';
    if(rest.some(c=>c.fromEventId===a&&c.toEventId===b))return 'Đã có quan hệ giữa hai mốc này.';
    if(byId('events',a).date>byId('events',b).date)return 'Nguyên nhân phải có trước kết quả.';
    return '';
  }
  function preview() {
    const v=values(),err=check(v);
    $('#edge-error').textContent=err;$('#edge-submit').disabled=!!err;$('#trace-draft').disabled=!!err;
    $('#draft-text').textContent=v.explanation||'Phần giải thích sẽ hiển thị ở đây.';
    if(err){$('#draft-graph').innerHTML=empty('Chưa thể nối',err);return;}
    graph($('#draft-graph'),[{...v,id:'draft',label:v.label||'Dẫn đến'}],v.fromEventId);
  }
  function edit(item) {
    row=item;const opts=eventOptions();
    $('#link-form').innerHTML=`<h2>${row?'Sửa liên kết':'Liên kết mới'}</h2><form class="stack" id="edge-editor">
      ${field('fromEventId','Nguyên nhân',row?.fromEventId||'e16',opts)}${field('toEventId','Kết quả',row?.toEventId||'e21',opts)}
      ${field('label','Nhãn quan hệ',row?.label,'text','required maxlength="24" placeholder="Tạo điều kiện"')}
      ${field('explanation','Giải thích',row?.explanation,'textarea','required minlength="12" maxlength="1800"')}
      <div class="error-text" id="edge-error" role="alert"></div><div class="actions">${btn('Truy vết bằng AI','id="trace-draft"','spark')}<button class="button primary" id="edge-submit" type="submit">Lưu liên kết</button></div></form>`;
    $('#edge-editor').addEventListener('input',preview);
    $('#trace-draft').addEventListener('click',()=>{
      const v=values(); const evidence=v.explanation || byId('events',v.fromEventId).meaning+' '+byId('events',v.toEventId).summary;
      trace(v.fromEventId,[{...v,id:'draft',explanation:evidence}],value=>{if(value.length>1800)throw Error('Nội dung dài quá 1800 ký tự.');$('#explanation').value=value;preview();});
    });
    $('#edge-editor').addEventListener('submit',async e=>{
      e.preventDefault();const v=values();const err=check(v);
      if(err || !v.label || v.explanation.length<12){$('#edge-error').textContent=err||'Hãy ghi nhãn và giải thích ít nhất 12 ký tự.';return;}
      try {$('#edge-submit').disabled=true;const c=await save('causalityLinks',v,row?.id);edit(c);list();toast('Đã lưu quan hệ.');}
      catch (error){$('#edge-error').textContent=error.message;$('#edge-submit').disabled=false;}
    });preview();
  }
  connectArchive(main,()=>{list();preview();});$('#new-link').addEventListener('click',()=>edit(null));
  on(main,'click','[data-edit]',b=>{edit(byId('causalityLinks',b.dataset.edit));$('#link-form').scrollIntoView();});
  $('#link-status').addEventListener('change',list);list();edit(edges().find(c=>c.fromEventId==='e16')||edges()[0]);
}
export function render() {
  const view={'teacher-dashboard':dashboard,'teacher-event-manage':eventPage,'teacher-timeline-build':timelinePage,'teacher-causality-build':causalityPage,'teacher-assignment':assignmentPage};
  view[page]();
}
