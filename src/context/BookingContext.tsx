import { createContext, useContext, useState, ReactNode } from 'react';
import { BARANG, IconName } from '@/data/barang';

export type StatusBooking = 'Menunggu' | 'Disetujui' | 'Berjalan' | 'Selesai' | 'Ditolak' | 'Dibatalkan';

// Urutan status normal sebuah sewa
export const ALUR_STATUS: StatusBooking[] = ['Menunggu', 'Disetujui', 'Berjalan', 'Selesai'];

export type Booking = {
  id: string;
  barangId: string;
  mulai: number; // timestamp
  durasi: number; // hari
  jumlah: number;
  catatan: string;
  total: number;
  status: StatusBooking;
  dibuat: number; // timestamp
};

export type Notif = {
  id: string;
  bookingId: string;
  judul: string;
  isi: string;
  ikon: IconName;
  waktu: number;
  dibaca: boolean;
};

type BookingBaru = Omit<Booking, 'id' | 'status' | 'dibuat'>;

type BookingCtx = {
  bookings: Booking[];
  notifikasi: Notif[];
  belumDibaca: number;
  tambah: (data: BookingBaru) => Booking;
  ubahStatus: (id: string, status: StatusBooking) => void;
  tandaiDibaca: (id: string) => void;
  tandaiSemuaDibaca: () => void;
};

const BookingContext = createContext<BookingCtx | null>(null);

const infoBarang = (id: string) => {
  const b = BARANG.find((x) => x.id === id);
  return { nama: b?.nama ?? 'barang', pemilik: b?.pemilik ?? 'Pemilik' };
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notifikasi, setNotifikasi] = useState<Notif[]>([]);

  const dorong = (bookingId: string, judul: string, isi: string, ikon: IconName) =>
    setNotifikasi((prev) => [
      {
        id: `N${Date.now()}${Math.random().toString(36).slice(2, 6)}`,
        bookingId, judul, isi, ikon, waktu: Date.now(), dibaca: false,
      },
      ...prev,
    ]);

  const tambah = (data: BookingBaru) => {
    const baru: Booking = {
      ...data,
      id: `BK${Date.now().toString().slice(-6)}`,
      status: 'Menunggu',
      dibuat: Date.now(),
    };
    setBookings((prev) => [baru, ...prev]);
    dorong(
      baru.id,
      'Pengajuan Booking Berhasil',
      `Pengajuan sewa ${infoBarang(data.barangId).nama} sudah dikirim ke pemilik.`,
      'checkmark-circle',
    );
    return baru;
  };

  const ubahStatus = (id: string, status: StatusBooking) => {
    const b = bookings.find((x) => x.id === id);
    if (!b) return;
    setBookings((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));

    const { nama, pemilik } = infoBarang(b.barangId);
    const pesan: Partial<Record<StatusBooking, [string, string, IconName]>> = {
      Disetujui: ['Pengajuan Disetujui', `${pemilik} menyetujui pengajuan sewa ${nama}.`, 'checkmark-done-circle'],
      Berjalan: ['Sewa Dimulai', `Masa sewa ${nama} sudah dimulai.`, 'play-circle'],
      Selesai: ['Sewa Selesai', `Sewa ${nama} sudah selesai. Terima kasih!`, 'flag'],
      Dibatalkan: ['Pengajuan Dibatalkan', `Kamu membatalkan pengajuan sewa ${nama}.`, 'close-circle'],
    };
    const p = pesan[status];
    if (p) dorong(id, p[0], p[1], p[2]);
  };

  const tandaiDibaca = (id: string) =>
    setNotifikasi((prev) => prev.map((n) => (n.id === id ? { ...n, dibaca: true } : n)));

  const tandaiSemuaDibaca = () => setNotifikasi((prev) => prev.map((n) => ({ ...n, dibaca: true })));

  const belumDibaca = notifikasi.filter((n) => !n.dibaca).length;

  return (
    <BookingContext.Provider
      value={{ bookings, notifikasi, belumDibaca, tambah, ubahStatus, tandaiDibaca, tandaiSemuaDibaca }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking harus dipakai di dalam BookingProvider');
  return ctx;
}
