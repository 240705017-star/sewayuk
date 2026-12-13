import { createContext, useContext, useState, ReactNode } from 'react';
import { BARANG, Barang, KATEGORI } from '@/data/barang';

type DataBaru = {
  nama: string;
  harga: number;
  kategori: string;
  sub: string;
  deskripsi: string;
  foto?: string;
  pemilik: string;
};

type Ctx = {
  barangSaya: Barang[];
  tambahBarang: (data: DataBaru) => Barang;
};

const BarangSayaContext = createContext<Ctx | null>(null);

export function BarangSayaProvider({ children }: { children: ReactNode }) {
  const [barangSaya, setBarangSaya] = useState<Barang[]>([]);

  const tambahBarang = (data: DataBaru) => {
    const kategori = KATEGORI.find((k) => k.slug === data.kategori);
    const ikon = kategori?.sub.find((s) => s.slug === data.sub)?.ikon ?? kategori?.ikon ?? 'cube-outline';

    const baru: Barang = {
      id: `saya-${Date.now()}`,
      nama: data.nama,
      harga: data.harga,
      kategori: data.kategori,
      sub: data.sub,
      jarak: '0 km',
      ikon,
      pemilik: data.pemilik,
      deskripsi: data.deskripsi,
      tersedia: true,
      foto: data.foto,
      milikSaya: true,
    };

    // Masukkan juga ke katalog dummy supaya barang baru muncul di pencarian,
    // kategori, dan halaman detail. Kalau nanti pakai API, bagian ini diganti request ke server.
    BARANG.unshift(baru);
    setBarangSaya((prev) => [baru, ...prev]);
    return baru;
  };

  return <BarangSayaContext.Provider value={{ barangSaya, tambahBarang }}>{children}</BarangSayaContext.Provider>;
}

export function useBarangSaya() {
  const ctx = useContext(BarangSayaContext);
  if (!ctx) throw new Error('useBarangSaya harus dipakai di dalam BarangSayaProvider');
  return ctx;
}
