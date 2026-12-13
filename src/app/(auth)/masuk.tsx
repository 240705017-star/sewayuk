import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Logo from '@/components/Logo';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useAuth } from '@/context/AuthContext';
import { info } from '@/utils/dialog';
import { colors, fonts } from '@/constants/theme';

export default function Masuk() {
  const [akun, setAkun] = useState('');
  const [sandi, setSandi] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { masuk } = useAuth();
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const e: Record<string, string> = {};
    if (!akun.trim()) e.akun = 'Email wajib diisi';
    if (!sandi) e.sandi = 'Kata sandi wajib diisi';
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    setLoading(true);
    try {
      await masuk(akun.trim(), sandi);
      router.replace('/(tabs)/home');
    } catch (err) {
      const x = err as { message?: string };
      setErrors({ form: x.message || 'Terjadi kesalahan, coba lagi' });
    } finally {
      setLoading(false);
    }
  };

  const belumTersedia = (nama: string) =>
    info('Segera hadir', `Masuk dengan ${nama} belum tersedia.`);

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
          <Logo size={44} nameSize={20} />
          <Text style={styles.title}>Selamat Datang Kembali!</Text>
          <Text style={styles.subtitle}>Masuk untuk melanjutkan atau menyewakan barang.</Text>

          <View style={styles.form}>
            <Input label="Email" icon="mail-outline" value={akun} onChangeText={setAkun}
              placeholder="Masukkan email" keyboardType="email-address" error={errors.akun} />
            <Input label="Kata Sandi" icon="lock-closed-outline" value={sandi} onChangeText={setSandi}
              placeholder="Masukkan kata sandi" secure error={errors.sandi} />

            <TouchableOpacity style={styles.forgot}>
              <Text style={styles.link}>Lupa kata sandi?</Text>
            </TouchableOpacity>

            {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}

            <Button title={loading ? 'Memproses...' : 'Masuk'} onPress={submit} disabled={loading} />

            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.dividerText}>atau masuk dengan</Text>
              <View style={styles.line} />
            </View>

            <View style={styles.social}>
              <View style={{ flex: 1 }}>
                <Button title="Google" variant="outline" icon="logo-google" onPress={() => belumTersedia('Google')} />
              </View>
              <View style={{ flex: 1 }}>
                <Button title="Apple" variant="outline" icon="logo-apple" onPress={() => belumTersedia('Apple')} />
              </View>
            </View>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Belum punya akun? </Text>
              <TouchableOpacity onPress={() => router.replace('/(auth)/daftar')}>
                <Text style={styles.link}>Daftar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: 24, paddingTop: 40 },
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary, marginTop: 28 },
  subtitle: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted, marginTop: 4 },
  form: { marginTop: 24 },
  forgot: { alignSelf: 'flex-end', marginBottom: 16, marginTop: -4 },
  link: { fontFamily: fonts.semibold, fontSize: 12, color: colors.primary },
  formError: { fontFamily: fonts.regular, fontSize: 12, color: colors.danger, textAlign: 'center', marginBottom: 12 },
  divider: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 20 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  social: { flexDirection: 'row', gap: 12 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
});
