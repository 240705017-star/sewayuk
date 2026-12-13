import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Logo from '@/components/Logo';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useAuth } from '@/context/AuthContext';
import { colors, fonts, radius } from '@/constants/theme';

export default function Daftar() {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [hp, setHp] = useState('');
  const [sandi, setSandi] = useState('');
  const [konfirmasi, setKonfirmasi] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { daftar } = useAuth();
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    const nomor = hp.replace(/\D/g, '').replace(/^0/, '');
    if (!nama.trim()) e.nama = 'Nama lengkap wajib diisi';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = 'Email tidak valid, contoh: nama@contoh.com';
    if (!/^8\d{8,11}$/.test(nomor)) e.hp = 'Nomor HP tidak valid, contoh: 82124567891';
    if (sandi.length < 8) e.sandi = 'Kata sandi minimal 8 karakter';
    if (konfirmasi !== sandi) e.konfirmasi = 'Kata sandi tidak sama';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    const nomor = hp.replace(/\D/g, '').replace(/^0/, '');
    setLoading(true);
    try {
      await daftar(nama.trim(), email.trim(), `+62${nomor}`, sandi);
      router.replace('/(tabs)/home');
    } catch (err) {
      const e = err as { status?: number; message?: string };
      if (e.status === 409) setErrors({ email: 'Email ini sudah terdaftar' });
      else setErrors({ form: e.message || 'Terjadi kesalahan, coba lagi' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <Logo size={40} nameSize={18} />
            <Text style={styles.title}>Buat Akun</Text>
            <Text style={styles.subtitle}>Daftar sekarang untuk mulai menyewa atau menyewakan barang.</Text>
          </View>

          <View style={styles.form}>
            <Input label="Nama Lengkap*" icon="person-outline" value={nama} onChangeText={setNama}
              placeholder="Masukkan Nama Lengkap" autoCapitalize="words" error={errors.nama} />
            <Input label="Email*" icon="mail-outline" value={email} onChangeText={setEmail}
              placeholder="nama@contoh.com" keyboardType="email-address" error={errors.email} />
            <Input label="Nomor Hp*" icon="call-outline" prefix="+62" value={hp} onChangeText={setHp}
              placeholder="821 2456 7891" keyboardType="phone-pad" error={errors.hp} />
            <Input label="Kata Sandi*" icon="lock-closed-outline" value={sandi} onChangeText={setSandi}
              placeholder="Minimal 8 Karakter" secure error={errors.sandi} />
            <Input label="Konfirmasi Kata Sandi*" icon="refresh-outline" value={konfirmasi} onChangeText={setKonfirmasi}
              placeholder="Ulang kata sandi kamu" secure error={errors.konfirmasi} />

            <View style={styles.info}>
              <Ionicons name="shield-checkmark" size={16} color={colors.primary} />
              <Text style={styles.infoText}>Data terlindungi dengan enkripsi keamanan transaksi & jaminan sewa aman.</Text>
            </View>

            {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}

            <Button title={loading ? 'Memproses...' : 'Daftar Sekarang'} onPress={submit} disabled={loading} />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Sudah punya akun? </Text>
              <TouchableOpacity onPress={() => router.replace('/(auth)/masuk')}>
                <Text style={styles.link}>Masuk</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.surface },
  scroll: { paddingBottom: 24 },
  header: {
    backgroundColor: colors.bg, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24,
    borderBottomLeftRadius: radius.xl, borderBottomRightRadius: radius.xl, gap: 6,
  },
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary, marginTop: 14 },
  subtitle: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  form: { paddingHorizontal: 24, paddingTop: 20 },
  info: {
    flexDirection: 'row', gap: 8, alignItems: 'center', backgroundColor: colors.infoBg,
    borderRadius: radius.sm, padding: 12, marginBottom: 16,
  },
  infoText: { flex: 1, fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  formError: { fontFamily: fonts.regular, fontSize: 12, color: colors.danger, textAlign: 'center', marginBottom: 12 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  footerText: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  link: { fontFamily: fonts.semibold, fontSize: 12, color: colors.primary },
});
