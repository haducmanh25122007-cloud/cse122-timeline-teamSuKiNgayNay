// Định dạng mốc theo độ chính xác của ngày trong tư liệu.
export function milestoneDate(value) {
  if (/^-\d+$/.test(value)) return Math.abs(Number(value)) + ' TCN';
  const [year, month, day] = value.split('-');
  return day ? [day, month, year].join('.') : month ? month + '.' + year : year;
}
