const HARI = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export const awalHari = (d: Date = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export const tambahHari = (d: Date, n: number) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

export const namaHari = (d: Date) => HARI[d.getDay()];
export const namaBulan = (d: Date) => BULAN[d.getMonth()];
export const formatTanggal = (d: Date) => `${d.getDate()} ${namaBulan(d)} ${d.getFullYear()}`;
export const formatTanggalPendek = (d: Date) => `${d.getDate()} ${namaBulan(d)}`;
export const formatTanggalLengkap = (d: Date) => `${namaHari(d)}, ${formatTanggal(d)}`;

export const waktuRelatif = (ts: number) => {
  const detik = Math.floor((Date.now() - ts) / 1000);
  if (detik < 60) return 'Baru saja';
  if (detik < 3600) return `${Math.floor(detik / 60)} menit lalu`;
  if (detik < 86400) return `${Math.floor(detik / 3600)} jam lalu`;
  return formatTanggal(new Date(ts));
};

export const formatJam = (d: Date) =>
  `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`;

// Jam kalau hari ini, tanggal pendek kalau hari lain
export const waktuChat = (ts: number) => {
  const d = new Date(ts);
  return d.toDateString() === new Date().toDateString() ? formatJam(d) : formatTanggalPendek(d);
};
