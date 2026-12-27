import { $, $$, main, page, params, href, esc, heading, link, btn, field, on, empty, icon, tag, date, events, table, toast, modal, fold, formAction, submit, bookNames } from '../ui.js';
import { current, roles, passwordFields } from '../auth.js';
import { db, active, byId, save, getBase, setBase, isRemote, usingFallback, simulation, setSimulation, collections } from '../api.js';
import { kpis, bars, ring } from './charts.js';
import { editor, editButton, manageList, periodTable, status, tabs } from './manage.js';
import { resetDialog } from './common.js';
const roleOptions=Object.entries(roles).filter(([r])=>r!=='visitor');
const connection=()=>isRemote()?'API trực tuyến':usingFallback()?'Dữ liệu dự phòng':'Bộ nhớ trình duyệt';
function dashboard() {
  const list=active('users'),graded=db.submissions.filter(s=>s.status==='graded').length;
  const log=JSON.parse(localStorage.getItem('skn.log') || '[]').slice(0,6);
  main.innerHTML=`<div class="wrap within">${heading('Quản trị hệ thống','Tổng quan quản trị','Nguồn hiện tại · '+connection(),link(href('admin-config'),'Cấu hình hệ thống','settings','button primary'))}
    <div class="stack-lg">${kpis([['Tài khoản hoạt động',list.length,'users'],['Sự kiện',events().length,'timeline'],['Ngân hàng đề',active('quizQuestions').length,'quiz'],['Bài nộp',db.submissions.length,'file']])}
      <div class="grid2"><section class="panel stack"><div class="rowline"><h2>Phân bố vai trò</h2>${link(href('admin-user-management'),'Quản lý','arrow','text-link')}</div>
      ${bars(roleOptions.map(([k,v])=>[v,list.filter(u=>u.role===k).length]),'Tài khoản theo vai trò',list.length,' người')}
      <div class="flex inset">${ring(Math.round(100*graded/Math.max(1,db.submissions.length)))}<div class="grow stack-sm"><h3>Tiến độ chấm bài</h3><p class="sub small">Đã trả điểm cho ${graded}/${db.submissions.length} bài nộp.</p></div></div></section>
      <section class="panel stack"><div class="rowline"><h2>Kho học liệu</h2>${tag(active('periods').length+' chủ đề')}</div>
      ${bars(active('periods').map(p=>[p.short,active('quizQuestions').filter(q=>q.periodId===p.id).length]),'Số câu mỗi chủ đề',Math.max(1,...active('periods').map(p=>active('quizQuestions').filter(q=>q.periodId===p.id).length)),' câu')}
      <div class="rowline small"><span>${active('timelines').length} trục thời gian</span><span>${active('causalityLinks').length} liên kết nhân quả</span></div></section></div>
      <section class="panel stack"><header class="rowline"><h2>Hoạt động trên thiết bị</h2><small class="sub">6 thao tác gần đây</small></header>
      ${log.length?table(['Thời gian','Tài khoản','Hoạt động','Nội dung'],log.map(r=>[date(r.date)+' · '+new Date(r.date).toLocaleTimeString('vi-VN'),esc(byId('users',r.user)?.name || 'Khách'),esc(r.action),esc(r.label)])):empty('Chưa có thao tác','Các lần đăng nhập và lưu thay đổi trên thiết bị sẽ được ghi tại đây.')}</section></div></div>`;
}
function userEditor(row,after) {
  const u=row||{};const self=u.id===current().id;
  const d=editor(u.id?'Sửa tài khoản':'Tạo tài khoản',`<div class="grid2">
    ${field('name','Họ và tên',u.name,'text','required minlength="2" maxlength="65" autocomplete="off"')}
    ${field('email','Email',u.email,'email','required maxlength="130" autocomplete="off"')}
    ${field('role','Vai trò',u.role||'student',roleOptions,self?'disabled':'required')}
    ${field('className','Lớp',u.className,'text','maxlength="24" placeholder="12A1"')}
    ${field('newPassword',u.id?'Mật khẩu mới (để trống nếu giữ nguyên)':'Mật khẩu thực hành','','password',(u.id?'':'required ')+'minlength="8" maxlength="96" autocomplete="new-password"','full')}
    <p class="notice full">${self?'Bạn đang chỉnh sửa chính mình. Vai trò của phiên hiện tại được giữ nguyên.':'Dùng tài khoản minh họa và địa chỉ email mẫu trong môi trường thực hành.'}</p></div>`,
  async v=>{
    const role=self?u.role:v.role;
    if(v.name.length<2)throw Error('Họ tên cần ít nhất hai ký tự.');
    if(role!=='admin'&&!v.className)throw Error('Học sinh và giáo viên cần có lớp.');
    if(!u.id && !v.newPassword || v.newPassword && v.newPassword.length<8)throw Error('Mật khẩu cần ít nhất tám ký tự.');
    await save('users',{name:v.name,email:v.email.toLowerCase(),role,className:role==='admin'?'':v.className.toUpperCase(),
      ...(!u.id?{learned:[],readIds:[]}:{}),...(v.newPassword?await passwordFields(v.newPassword):{})},u.id);
  },{after});
  function toggle(){const control=$('#className',d);control.disabled=$('#role',d).value==='admin';control.required=!control.disabled;}
  $('#role',d).addEventListener('change',toggle);toggle();
}
function users() {
  main.innerHTML=`<div class="wrap within">${heading('Quản trị hệ thống','Quản lý tài khoản','Phân lớp, giao vai trò và quản lý quyền sử dụng của tài khoản mẫu.')}<div id="tool" class="stack"></div></div>`;
  const root=$('#tool');
  const refresh=manageList(root,{
    extra:field('role-filter','Vai trò','',[['','Mọi vai trò'],...roleOptions],''),get:()=>db.users.filter(u=>!$('#role-filter').value||u.role===$('#role-filter').value),
    search:u=>[u.name,u.email,u.className].join(' '),edit:userEditor,add:'Thêm tài khoản',
    render:rows=>table(['Tài khoản','Vai trò','Lớp','Trạng thái','Thao tác'],rows.map(u=>[
      `<div class="stack-sm"><strong>${esc(u.name)} ${u.id===current().id?'· Bạn':''}</strong><small class="sub">${esc(u.email)}</small></div>`,esc(roles[u.role]),esc(u.className||'—'),u.status==='active'?tag('Hoạt động','good'):tag('Vô hiệu hóa','bad'),
      `<div class="actions">${editButton(u.id)}${btn(u.status==='active'?'Vô hiệu hóa':'Kích hoạt',`data-toggle-user="${u.id}" ${u.id===current().id?'disabled':''}`,u.status==='active'?'archive':'reset','button mini')}</div>`]))
  });
  $('#status option[value=archived]').textContent='Vô hiệu hóa';
  on(root,'click','[data-toggle-user]',b=>{
    const u=byId('users',b.dataset.toggleUser);if(!u || u.id===current().id)return;
    const enabled=u.status==='active',action=enabled?'Vô hiệu hóa':'Kích hoạt';
    editor(action+' tài khoản',`<p>${action} tài khoản của <strong>${esc(u.name)}</strong>? Các bài đã nộp và kết quả cũ được giữ nguyên.</p>`,
      ()=>save('users',{status:enabled?'archived':'active'},u.id),{after:refresh,label:action});
  });
}
function configureBooks(root) {
  root.innerHTML=`<form class="panel stack" id="book-setup"><h2>Bộ sách theo chủ đề</h2><p class="sub">Chọn bộ sách được sử dụng cho từng chủ đề. Thay đổi áp dụng cho bộ lọc học tập và luyện đề. Mỗi chủ đề cần ít nhất một bộ sách.</p>
    ${table(['Chủ đề','Kết nối tri thức','Chân trời sáng tạo','Cánh diều'],active('periods').map(p=>[esc(p.short),...Object.entries(bookNames).map(([code,title])=>`<label class="cluster" for="${p.id}-${code}"><input type="checkbox" name="${p.id}" id="${p.id}-${code}" value="${code}" aria-label="${esc(title+' · '+p.short)}" ${p.books.includes(code)?'checked':''}><span class="small">${code==='CD'?'Cánh diều':code}</span></label>`)]))}
    <div>${submit('Lưu cấu hình sách')}</div></form>`;
  formAction($('#book-setup'),async(_,form)=>{
    const values=new FormData(form);
    const rows=active('periods').map(p=>({p,books:values.getAll(p.id)}));
    if(rows.some(r=>!r.books.length))throw Error('Có chủ đề chưa chọn bộ sách.');
    for(const {p,books} of rows) if(p.books.join()!==books.join())await save('periods',{books},p.id);
    toast('Đã lưu bộ sách cho từng chủ đề.');
  });
}
function apiPanel(root) {
  root.innerHTML=`<div class="grid2 top"><form class="panel stack" id="api-form"><div class="rowline"><h2>Nguồn dữ liệu</h2>${tag(connection(),isRemote()?'good':usingFallback()?'warn':'info')}</div>
    ${field('endpoint','URL gốc JSON Server hoặc MockAPI',getBase(),'url','placeholder="http://127.0.0.1:3001"')}
    <p class="small sub">Để trống để dùng bản cục bộ. API cần hỗ trợ GET, POST và PUT cho cả 9 danh mục. Nếu không đọc được, hệ thống tự chuyển về dữ liệu trên thiết bị.</p>
    <details><summary>Danh mục cần có</summary><p class="small sub breakable">${collections.join(' · ')}</p></details>
    <div class="actions">${submit('Lưu kết nối')}${btn('Dùng máy cục bộ','id="local-api"','plus','button mini')}</div></form>
    <section class="panel stack"><h2>Kiểm thử giao diện</h2><form id="simulation-form" class="stack">${field('scenario','Tình huống',simulation(),[['normal','Bình thường'],['loading','Đang tải'],['empty','Dữ liệu rỗng'],['error','Lỗi có thể thử lại']])}<div>${submit('Bật mô phỏng')}</div></form>
    <div class="stack-sm divider"><p class="small sub">Khôi phục sẽ đăng xuất và thay dữ liệu trình duyệt bằng bản mẫu đóng gói. Không thay đổi dữ liệu ở máy chủ API.</p><div>${btn('Khôi phục dữ liệu mẫu','id="restore"','reset')}</div></div></section></div>`;
  $('#local-api').addEventListener('click',()=>{ $('#endpoint').value='http://127.0.0.1:3001'; });
  formAction($('#api-form'),v=>{setBase(v.endpoint);location.reload();});
  formAction($('#simulation-form'),v=>{setSimulation(v.scenario);location.assign(href('admin-dashboard'));});
  $('#restore').addEventListener('click',resetDialog);
}
function config() {
  main.innerHTML=`<div class="wrap within">${heading('Quản trị hệ thống','Cấu hình hệ thống','Quản lý học liệu, bộ sách và chế độ dữ liệu dùng trong bài thực hành.')}<div class="stack-lg"><nav class="cluster" id="tabs" aria-label="Nhóm cấu hình"></nav><section id="tool"></section></div></div>`;
  const panels={periods:periodTable,books:configureBooks,api:apiPanel};
  const tab=params.get('tab');tabs($('#tabs'),[['periods','Chủ đề và giai đoạn'],['books','Bộ sách giáo khoa'],['api','API và dữ liệu']],Object.hasOwn(panels,tab)?tab:'periods',(id,root)=>{history.replaceState({},'','?tab='+id);panels[id](root);});
}
export function render() { ({'admin-dashboard':dashboard,'admin-user-management':users,'admin-config':config})[page](); }
