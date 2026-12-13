import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export type Barang = {
  id: string;
  nama: string;
  harga: number; // per hari
  kategori: string; // slug kategori
  sub: string; // slug sub kategori
  jarak: string;
  ikon: IconName;
  pemilik: string;
  deskripsi: string;
  tersedia: boolean;
  populer?: boolean;
  foto?: string; // uri foto (barang yang diposting pengguna)
  milikSaya?: boolean;
};

export type SubKategori = { slug: string; nama: string; ikon: IconName };
export type Kategori = { slug: string; nama: string; ikon: IconName; sub: SubKategori[] };

export const KATEGORI: Kategori[] = [
  {
    slug: 'elektronik',
    nama: 'Elektronik',
    ikon: 'laptop-outline',
    sub: [
      { slug: 'kamera', nama: 'Kamera', ikon: 'camera-outline' },
      { slug: 'proyektor', nama: 'Proyektor', ikon: 'easel-outline' },
      { slug: 'speaker', nama: 'Speaker', ikon: 'volume-high-outline' },
      { slug: 'joystick', nama: 'Joystick', ikon: 'game-controller-outline' },
      { slug: 'printer', nama: 'Printer', ikon: 'print-outline' },
      { slug: 'semua', nama: 'Lainnya', ikon: 'apps-outline' },
    ],
  },
  {
    slug: 'outdoor',
    nama: 'Outdoor',
    ikon: 'trail-sign-outline',
    sub: [
      { slug: 'tenda', nama: 'Tenda', ikon: 'bonfire-outline' },
      { slug: 'carrier', nama: 'Tas Carrier', ikon: 'bag-handle-outline' },
      { slug: 'alat-masak', nama: 'Alat Masak', ikon: 'flame-outline' },
    ],
  },
  {
    slug: 'kendaraan',
    nama: 'Kendaraan',
    ikon: 'car-sport-outline',
    sub: [
      { slug: 'sepeda', nama: 'Sepeda', ikon: 'bicycle-outline' },
      { slug: 'motor', nama: 'Motor', ikon: 'speedometer-outline' },
    ],
  },
  {
    slug: 'pesta',
    nama: 'Pesta',
    ikon: 'gift-outline',
    sub: [
      { slug: 'sound-system', nama: 'Sound System', ikon: 'musical-notes-outline' },
      { slug: 'tenda-pesta', nama: 'Tenda Pesta', ikon: 'home-outline' },
      { slug: 'kursi', nama: 'Kursi & Meja', ikon: 'people-outline' },
    ],
  },
];

export const BARANG: Barang[] = [
  { id: 'kamera-canon-1500d', nama: 'Kamera Canon EOS 1500D', harga: 100000, kategori: 'elektronik', sub: 'kamera', jarak: '1,2 km', ikon: 'camera-outline', pemilik: 'Arif Pratama', tersedia: true, populer: true,
    deskripsi: 'Kamera DSLR lengkap dengan lensa kit 18-55mm, baterai cadangan, dan memory card 32GB. Cocok untuk acara, wisuda, atau belajar fotografi.' },
  { id: 'kamera-sony-a6000', nama: 'Kamera Mirrorless Sony A6000', harga: 120000, kategori: 'elektronik', sub: 'kamera', jarak: '2,4 km', ikon: 'camera-outline', pemilik: 'Dewi Lestari', tersedia: true,
    deskripsi: 'Mirrorless ringan dengan lensa kit. Sudah termasuk tas kamera dan charger.' },
  { id: 'kamera-gopro-9', nama: 'Action Cam GoPro Hero 9', harga: 60000, kategori: 'elektronik', sub: 'kamera', jarak: '3,1 km', ikon: 'videocam-outline', pemilik: 'Rizky Fadhil', tersedia: false,
    deskripsi: 'Action cam tahan air untuk traveling dan olahraga. Termasuk casing dan tongkat selfie.' },
  { id: 'proyektor-epson', nama: 'Proyektor Epson EB-X06', harga: 75000, kategori: 'elektronik', sub: 'proyektor', jarak: '1,8 km', ikon: 'easel-outline', pemilik: 'Nadia Putri', tersedia: true, populer: true,
    deskripsi: 'Proyektor 3600 lumens untuk presentasi atau nonton bareng. Kabel HDMI dan VGA disediakan.' },
  { id: 'speaker-jbl-charge', nama: 'Speaker Bluetooth JBL Charge 5', harga: 50000, kategori: 'elektronik', sub: 'speaker', jarak: '0,9 km', ikon: 'volume-high-outline', pemilik: 'Fajar Ramadhan', tersedia: true, populer: true,
    deskripsi: 'Speaker portabel tahan air dengan baterai awet sampai 20 jam.' },
  { id: 'stik-ps5', nama: 'Stik PS5 DualSense', harga: 25000, kategori: 'elektronik', sub: 'joystick', jarak: '2,0 km', ikon: 'game-controller-outline', pemilik: 'Bagas Saputra', tersedia: true,
    deskripsi: 'Stik original PS5, kondisi mulus. Kabel charger USB-C disertakan.' },
  { id: 'printer-canon-g2010', nama: 'Printer Canon Pixma G2010', harga: 40000, kategori: 'elektronik', sub: 'printer', jarak: '1,5 km', ikon: 'print-outline', pemilik: 'Siti Aminah', tersedia: true,
    deskripsi: 'Printer tinta infus warna untuk kebutuhan tugas dan laporan. Tinta sudah terisi penuh.' },
  { id: 'tenda-camping-4', nama: 'Tenda Camping Kapasitas 4 Orang', harga: 75000, kategori: 'outdoor', sub: 'tenda', jarak: '2,7 km', ikon: 'bonfire-outline', pemilik: 'Hendra Wijaya', tersedia: true, populer: true,
    deskripsi: 'Tenda double layer anti air, mudah dipasang. Termasuk pasak dan flysheet.' },
  { id: 'carrier-60l', nama: 'Tas Carrier 60 Liter', harga: 35000, kategori: 'outdoor', sub: 'carrier', jarak: '1,1 km', ikon: 'bag-handle-outline', pemilik: 'Mulyadi', tersedia: true,
    deskripsi: 'Carrier 60L dengan rain cover dan back system nyaman untuk pendakian 2 sampai 3 hari.' },
  { id: 'kompor-nesting', nama: 'Kompor Portable & Nesting', harga: 20000, kategori: 'outdoor', sub: 'alat-masak', jarak: '3,5 km', ikon: 'flame-outline', pemilik: 'Hendra Wijaya', tersedia: false,
    deskripsi: 'Set kompor lipat dan nesting panci untuk camping. Gas tidak termasuk.' },
  { id: 'sepeda-polygon', nama: 'Sepeda Gunung Polygon', harga: 50000, kategori: 'kendaraan', sub: 'sepeda', jarak: '1,6 km', ikon: 'bicycle-outline', pemilik: 'Yusuf Maulana', tersedia: true, populer: true,
    deskripsi: 'Sepeda gunung 27,5 inci, rem cakram, kondisi terawat. Helm disediakan.' },
  { id: 'motor-vario-125', nama: 'Motor Honda Vario 125', harga: 90000, kategori: 'kendaraan', sub: 'motor', jarak: '2,2 km', ikon: 'speedometer-outline', pemilik: 'Rahmat Hidayat', tersedia: true,
    deskripsi: 'Motor matic irit untuk keperluan harian. Peminjam wajib membawa SIM C dan KTP.' },
  { id: 'sound-system-portable', nama: 'Sound System Portable + Mic', harga: 150000, kategori: 'pesta', sub: 'sound-system', jarak: '2,9 km', ikon: 'musical-notes-outline', pemilik: 'Rio Anggara', tersedia: true,
    deskripsi: 'Sound system beroda dengan dua mic wireless, cocok untuk acara kecil sampai 50 orang.' },
  { id: 'tenda-pesta-3x3', nama: 'Tenda Pesta 3x3 Meter', harga: 120000, kategori: 'pesta', sub: 'tenda-pesta', jarak: '4,0 km', ikon: 'home-outline', pemilik: 'Lina Marlina', tersedia: true,
    deskripsi: 'Tenda lipat 3x3 meter dengan rangka besi, mudah dibongkar pasang.' },
  { id: 'kursi-lipat-20', nama: 'Kursi Lipat (20 Unit)', harga: 80000, kategori: 'pesta', sub: 'kursi', jarak: '3,3 km', ikon: 'people-outline', pemilik: 'Lina Marlina', tersedia: true,
    deskripsi: 'Paket 20 kursi lipat untuk acara keluarga atau rapat. Harga per paket per hari.' },
];

export const formatRupiah = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
