# SewaYuk

Aplikasi marketplace sewa barang. Cari barang yang kamu butuhkan, ajukan sewa, chat dengan pemilik,
atau sewakan barangmu sendiri. Satu kode untuk Android, iOS, dan web.

**Teknologi:** React Native (Expo, Expo Router, TypeScript), Supabase (Auth, PostgreSQL, Storage),
dideploy ke Vercel.

## Menjalankan di laptop

```bash
npm install
cp .env.example .env.local     # di Windows: copy .env.example .env.local
# isi EXPO_PUBLIC_SUPABASE_URL dan EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY di .env.local
npx expo start
```

Pindai QR code dengan Expo Go (HP), atau tekan `w` untuk membuka versi web.

## Database

Skrip SQL ada di folder `sql/`. Jalankan berurutan di Supabase (SQL Editor).

## Struktur

```
src/app/          layar (routing berbasis file, Expo Router)
src/components/   komponen tampilan yang dipakai ulang
src/context/      state aplikasi (akun, favorit, pengajuan, chat)
src/constants/    tema warna dan font
src/data/         data kategori dan contoh barang
src/lib/          klien Supabase
src/utils/        fungsi bantu
sql/              skema database
```

## Build web

```bash
npx expo export -p web
```

Hasilnya ada di folder `dist/`.
