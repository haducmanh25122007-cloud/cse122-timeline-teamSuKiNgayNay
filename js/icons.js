// Đường nét 24 × 24 vẽ bằng nét đơn. Nhãn truy cập thuộc về nút chứa biểu tượng.
const paths = {
  arrow: 'M4 12h16m-6-6 6 6-6 6', left: 'M20 12H4m6 6-6-6 6-6', up: 'M12 20V4m-6 6 6-6 6 6', down: 'M12 4v16m6-6-6 6-6-6',
  right: 'm9 5 7 7-7 7', back: 'm15 5-7 7 7 7', expand: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  compass: 'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M16.5 7.5l-3 6-6 3 3-6z',
  moon: 'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z', sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6m10.8 10.8L19 19M5 19l1.6-1.6M17.4 6.6 19 5',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
  users: 'M13 8A4 4 0 1 1 5 8a4 4 0 0 1 8 0M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m0-17a4 4 0 0 1 0 8m2 2q4 1 4 7',
  book: 'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
  edit: 'M15 5l4 4M4 20l4-1L21 6a2 2 0 0 0-4-4L4 15zM13 21h8',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h6',
  quiz: 'M8 5H5v17h14V5h-3M9 2h6v5H9zM8 13l3 3 5-5',
  timeline: 'M2 12h3m4 0h6m4 0h3M9 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0m10 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0M7 10V4h4M17 14v6h-4',
  graph: 'M9 3h6v5H9zM2 16h6v5H2zm14 0h6v5h-6zM12 8v4M5 16v-4h14v4',
  photo: 'M3 4h18v16H3zM3 17l5-5 4 4 5-6 4 4M10 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
  bell: 'M5 10a7 7 0 1 1 14 0v4l2 3H3l2-3zM10 21q2 1 4 0',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  plus: 'M5 12h14M12 5v14', minus: 'M5 12h14', close: 'M5 5l14 14M5 19 19 5', check: 'm4 12 5 5L20 6',
  menu: 'M3 6h18M3 12h18M3 18h18', out: 'M10 4H4v16h6m-1-8h12m-5-5 5 5-5 5',
  reset: 'M4 11a8 8 0 1 1 2 7M4 4v7h7', settings: 'M3 6h6m4 0h8M3 18h10m4 0h4M3 12h1m4 0h13M13 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  spark: 'M11 3q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9M19 2v6m-3-3h6M5 17v4m-2-2h4',
  pin: 'M6 21V3h13l-3 5 3 5H6', archive: 'M3 4h18v5H3zM5 9v11h14V9m-9 4h4',
  eye: 'M2 12Q12-3 22 12 12 27 2 12m13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  calendar: 'M3 5h18v16H3zM3 10h18M7 3v4m10-4v4', chart: 'M4 3v17h17M9 16v-4m5 4V5m5 11V9',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z', play:'M6 3v18l14-9z',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6', bookmark: 'M6 3h12v18l-6-4-6 4z',
  send:'M3 3l18 9-18 9 3-9zM6 12h15', alert:'M12 3 2 21h20zM12 10v4m0 3v.5',
  award:'M18 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0M8 14 6 22l6-3 6 3-2-8'
};
export function icon(name) {
  return name ? `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name] || paths.arrow}"/></svg>` : '';
}
