import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { supabase } from '@/lib/supabase';

export type User = { id: string; nama: string; kontak: string; noHp?: string };

type AuthCtx = {
  user: User | null;
  siap: boolean; // false selama sesi lama sedang dicek
  masuk: (email: string, password: string) => Promise<void>;
  daftar: (nama: string, email: string, noHp: string, password: string) => Promise<void>;
  perbarui: (data: { nama: string }) => Promise<void>;
  keluar: () => void;
};

const AuthContext = createContext<AuthCtx | null>(null);

// Error yang dilempar ke layar: punya `status` (401 sandi salah, 409 sudah terdaftar) dan pesan Indonesia
class AuthError extends Error {
  status: number;
  constructor(pesan: string, status = 0) {
    super(pesan);
    this.status = status;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ubahError(err: any): AuthError {
  const kode = String(err?.code ?? '');
  const pesan = String(err?.message ?? '');

  if (kode === 'invalid_credentials' || /invalid login credentials/i.test(pesan)) {
    return new AuthError('Email atau kata sandi salah', 401);
  }
  if (kode === 'user_already_exists' || kode === 'email_exists' || /already (been )?registered/i.test(pesan)) {
    return new AuthError('Email ini sudah terdaftar', 409);
  }
  if (kode === 'email_not_confirmed') {
    return new AuthError('Email belum dikonfirmasi. Matikan "Confirm email" di Supabase (Authentication > Sign In / Providers > Email).');
  }
  if (kode === 'email_address_invalid' || kode === 'validation_failed') {
    return new AuthError('Format email tidak valid');
  }
  if (kode === 'weak_password') {
    return new AuthError('Kata sandi terlalu lemah, gunakan minimal 8 karakter');
  }
  if (kode === 'over_email_send_rate_limit' || kode === 'over_request_rate_limit') {
    return new AuthError('Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.');
  }
  if (kode === 'signup_disabled' || kode === 'email_provider_disabled') {
    return new AuthError('Pendaftaran dengan email belum diaktifkan di Supabase (Authentication > Sign In / Providers > Email).');
  }
  if (/network|fetch/i.test(pesan)) {
    return new AuthError('Tidak bisa terhubung ke server. Periksa koneksi internet.');
  }
  return new AuthError(pesan || 'Terjadi kesalahan, coba lagi');
}

async function ambilUser(u: SupabaseUser): Promise<User> {
  const { data } = await supabase.from('profiles').select('nama').eq('id', u.id).maybeSingle();
  return {
    id: u.id,
    nama: data?.nama ?? (u.user_metadata?.nama as string | undefined) ?? 'Pengguna SewaYuk',
    kontak: u.email ?? '',
    noHp: (u.user_metadata?.no_hp as string | undefined) || undefined,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    // Pulihkan sesi yang tersimpan saat aplikasi dibuka
    supabase.auth
      .getSession()
      .then(async ({ data }) => {
        if (data.session) setUser(await ambilUser(data.session.user));
      })
      .catch(() => {})
      .finally(() => setSiap(true));

    // Di dalam callback ini jangan memanggil query Supabase (bisa macet), cukup ubah state
    const { data: langganan } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) setUser(null);
    });
    return () => langganan.subscription.unsubscribe();
  }, []);

  const masuk = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error || !data.user) throw ubahError(error);
    setUser(await ambilUser(data.user));
  };

  const daftar = async (nama: string, email: string, noHp: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: { data: { nama, no_hp: noHp } },
    });
    if (error) throw ubahError(error);
    if (!data.session || !data.user) {
      throw new AuthError(
        'Pendaftaran belum selesai. Email ini mungkin sudah terdaftar, atau "Confirm email" masih aktif di Supabase (Authentication > Sign In / Providers > Email).',
      );
    }
    setUser(await ambilUser(data.user));
  };

  const perbarui = async ({ nama }: { nama: string }) => {
    if (!user) throw new AuthError('Silakan masuk terlebih dahulu', 401);
    const { error } = await supabase
      .from('profiles')
      .update({ nama, updated_at: new Date().toISOString() })
      .eq('id', user.id)
      .select('nama')
      .single();
    if (error) throw ubahError(error);
    setUser({ ...user, nama });
  };

  const keluar = () => {
    supabase.auth.signOut();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, siap, masuk, daftar, perbarui, keluar }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam AuthProvider');
  return ctx;
}
