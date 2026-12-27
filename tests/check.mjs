import { readFileSync, readdirSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { photos } from '../js/photos.js';
const read = f => readFileSync(f,'utf8');
assert.equal(read('db.json'),read('assets/data/db.json'));
const data = JSON.parse(read('db.json'));
const min = { users:8, periods:6, events:18, timelines:6, causalityLinks:18, quizQuestions:48, quizResults:6, assignments:6, submissions:8 };
assert.deepEqual(Object.keys(data).sort(),Object.keys(min).sort());
for (const [key, count] of Object.entries(min)) {
  const rows = data[key];
  assert.ok(rows.length >= count, key);
  assert.equal(rows.length,new Set(rows.map(row => row.id)).size,key);
}
const ids = key => new Set(data[key].map(row => row.id));
const events = ids('events');
assert.equal(Object.keys(photos).length,20);
for (const [name,p] of Object.entries(photos)) {
  assert.ok(p.author && p.license && p.source.startsWith('https://commons.wikimedia.org/wiki/File:'));
  const bytes = readFileSync('assets/images/'+name+'.jpg');
  assert.equal(bytes.readUInt16BE(),0xffd8);
  assert.equal(bytes.readUInt16BE(bytes.length-2),0xffd9);
}
for (const e of [...data.events,...data.quizQuestions]) {
  assert.ok(ids('periods').has(e.periodId));
  assert.ok(['KNTT','CTST','CD'].every(book=>e.textbookRefs[book]?.includes('Bài ')),e.id);
}
for (const e of data.events) assert.ok(photos[e.image] && e.year === Number(e.date.slice(0,4)) && e.meaning && e.detail);
for (const t of data.timelines) assert.ok(t.eventIds.every(id => events.has(id)));
for (const c of data.causalityLinks) assert.ok(events.has(c.fromEventId) && events.has(c.toEventId));
const visited = new Set();
function traverse(id, path = []) {
  assert.ok(!path.includes(id),'Chu trình '+id);
  if (visited.has(id)) return;
  data.causalityLinks.filter(c=>c.fromEventId===id).forEach(c=>traverse(c.toEventId,[...path,id]));
  visited.add(id);
}
for (const id of events) traverse(id);
for (const q of data.quizQuestions) {
  assert.ok(events.has(q.relatedEventId) && q.sourceUrl.startsWith('https://') && q.explanation && q.source);
  assert.equal(q.options.length,4);
  assert.ok(q.type==='tf' ? q.passage && q.answer.length===4 && q.answer.every(a=>typeof a==='boolean') : Number.isInteger(q.answer) && q.options[q.answer]);
  assert.doesNotMatch(JSON.stringify(q),/nghóa|nơng|Đơng|cơng|�|Báo lỗi|Lời giải/);
}
const key = code => data.quizQuestions.filter(q=>q.examCode===code).map(q=>q.type==='mcq' ? 'ABCD'[q.answer] : q.answer.map(v=>v?'Đ':'S').join('')).join('');
assert.equal(key('0801'),'BDABADBACBDDCABDBADDBCAC'+'SĐĐSĐĐSĐSĐĐSĐSSS');
assert.equal(key('Tham khảo'),'ADBBĐSSSĐSĐSSSSĐSĐSS');
for (const result of data.quizResults) assert.ok(ids('users').has(result.userId) && result.questionIds.every(id=>ids('quizQuestions').has(id)));
for (const a of data.assignments) assert.ok(ids('users').has(a.teacherId) && events.has(a.relatedEventId));
for (const s of data.submissions) assert.ok(ids('users').has(s.userId) && ids('assignments').has(s.assignmentId));
const pages = ['index.html',...readdirSync('pages').filter(f=>f.endsWith('.html')).map(f=>'pages/'+f)].filter(existsSync);
for (const file of pages) {
  const text = read(file);
  assert.doesNotMatch(text,/sonw+s*=/i,file);
  assert.match(text,/<main[ >]/); assert.match(text,/<footer[ >]/);
}
console.log('Đúng lược đồ, ảnh, nguồn, khóa ngoại, đáp án và đồ thị. '+pages.length+' trang HTML.');
