import { createContext, useContext, useState, ReactNode } from 'react';

export type Pesan = {
  id: string;
  dari: 'saya' | 'pemilik';
  teks: string;
  waktu: number;
};

export type Percakapan = {
  id: string;
  pemilik: string;
  barangId?: string; // barang yang terakhir dibahas
  pesan: Pesan[];
  belumDibaca: number;
};

type ChatCtx = {
  percakapan: Percakapan[]; // terbaru di atas
  totalBelumDibaca: number;
  bukaPercakapan: (pemilik: string, barangId?: string) => string;
  kirim: (id: string, teks: string) => void;
  tandaiDibaca: (id: string) => void;
};

const ChatContext = createContext<ChatCtx | null>(null);

const slug = (nama: string) => nama.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const buatId = () => `P${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
const terakhir = (p: Percakapan) => p.pesan[p.pesan.length - 1]?.waktu ?? 0;

// Balasan otomatis pemilik (simulasi, belum ada backend)
const balasan = (teks: string) => {
  const t = teks.toLowerCase();
  if (t.includes('tersedia') || t.includes('ready')) return 'Masih tersedia kak, silakan ajukan booking ya.';
  if (t.includes('harga') || t.includes('nego')) return 'Harganya sudah pas kak. Kalau sewa lebih dari 3 hari bisa kita bicarakan.';
  if (t.includes('ambil') || t.includes('antar') || t.includes('lokasi')) return 'Bisa ambil di tempat saya ya kak, nanti saya kirim lokasinya.';
  if (t.includes('terima kasih') || t.includes('makasih')) return 'Sama-sama kak!';
  return 'Baik kak, nanti saya kabari lagi ya.';
};

export function ChatProvider({ children }: { children: ReactNode }) {
  const [daftar, setDaftar] = useState<Percakapan[]>([]);

  const tambahPesan = (id: string, dari: Pesan['dari'], teks: string, hitungBaru = false) =>
    setDaftar((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              pesan: [...p.pesan, { id: buatId(), dari, teks, waktu: Date.now() }],
              belumDibaca: p.belumDibaca + (hitungBaru ? 1 : 0),
            }
          : p,
      ),
    );

  const bukaPercakapan = (pemilik: string, barangId?: string) => {
    const id = slug(pemilik);
    setDaftar((prev) => {
      if (prev.some((p) => p.id === id)) {
        return prev.map((p) => (p.id === id ? { ...p, barangId: barangId ?? p.barangId } : p));
      }
      const baru: Percakapan = {
        id, pemilik, barangId, belumDibaca: 0,
        pesan: [{ id: buatId(), dari: 'pemilik', teks: 'Halo kak, ada yang bisa saya bantu?', waktu: Date.now() }],
      };
      return [baru, ...prev];
    });
    return id;
  };

  const kirim = (id: string, teks: string) => {
    const isi = teks.trim();
    if (!isi) return;
    tambahPesan(id, 'saya', isi);
    setTimeout(() => tambahPesan(id, 'pemilik', balasan(isi), true), 1400);
  };

  const tandaiDibaca = (id: string) =>
    setDaftar((prev) => prev.map((p) => (p.id === id && p.belumDibaca > 0 ? { ...p, belumDibaca: 0 } : p)));

  const percakapan = [...daftar].sort((a, b) => terakhir(b) - terakhir(a));
  const totalBelumDibaca = daftar.reduce((n, p) => n + p.belumDibaca, 0);

  return (
    <ChatContext.Provider value={{ percakapan, totalBelumDibaca, bukaPercakapan, kirim, tandaiDibaca }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat harus dipakai di dalam ChatProvider');
  return ctx;
}
