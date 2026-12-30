// Năm âm biểu thị TCN và chỉ có độ chính xác đến năm; không dùng năm 0.
// Ngày/tháng sau Công nguyên được kiểm tra trực tiếp, tránh Date.parse đổi năm 1–99.
export function parseMilestoneDate(value) {
  if (typeof value !== 'string') return null;
  const match = /^(-?\d{1,4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(value);
  if (!match) return null;
  const year = Number(match[1]);
  const month = match[2] ? Number(match[2]) : null;
  const day = match[3] ? Number(match[3]) : null;
  if (!year || (year < 0 && month !== null)) return null;
  if (month !== null && (month < 1 || month > 12)) return null;
  if (day !== null) {
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (day < 1 || day > days[month - 1]) return null;
  }
  return { year, month, day };
}

// So sánh theo niên đại thực; mốc ít chính xác đứng trước ngày/tháng cùng năm.
// Dữ liệu không hợp lệ xếp cuối để không phá thứ tự của các mốc hợp lệ.
export function compareMilestones(left, right) {
  const a = parseMilestoneDate(left);
  const b = parseMilestoneDate(right);
  if (!a || !b) return a ? -1 : b ? 1 : String(left).localeCompare(String(right));
  return a.year - b.year || (a.month || 0) - (b.month || 0) || (a.day || 0) - (b.day || 0);
}

// Định dạng mốc theo độ chính xác của ngày trong tư liệu.
export function milestoneDate(value) {
  if (/^-\d+$/.test(value)) return Math.abs(Number(value)) + ' TCN';
  const [year, month, day] = value.split('-');
  return day ? [day, month, year].join('.') : month ? month + '.' + year : year;
}
