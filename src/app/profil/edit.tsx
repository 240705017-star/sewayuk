import { useState } from 'react';
import { ScrollView, StyleSheet, KeyboardAvoidingView, Platform, View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Header from '@/components/Header';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { useAuth } from '@/context/AuthContext';
import { colors, fonts, radius } from '@/constants/theme';

export default function EditProfil() {
  const { user, perbarui } = useAuth();
  const [nama, setNama] = useState(user?.nama ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const simpan = async () => {
    if (!nama.trim()) {
      setErrors({ nama: 'Nama lengkap wajib diisi' });
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await perbarui({ nama: nama.trim() });
      router.back();
    } catch (err) {
      const x = err as { message?: string };
      setErrors({ form: x.message || 'Terjadi kesalahan, coba lagi' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header title="Informasi Pribadi" />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
          <Input label="Nama Lengkap" icon="person-outline" value={nama} onChangeText={setNama}
            placeholder="Masukkan nama lengkap" autoCapitalize="words" error={errors.nama} />

          <Text style={styles.label}>Email</Text>
          <View style={styles.readonly}>
            <Text style={styles.readonlyText}>{user?.kontak || '-'}</Text>
          </View>
          <Text style={styles.hint}>Email dipakai untuk masuk, jadi tidak bisa diubah di sini.</Text>

          <Text style={[styles.label, { marginTop: 16 }]}>Nomor HP</Text>
          <View style={styles.readonly}>
            <Text style={styles.readonlyText}>{user?.noHp || '-'}</Text>
          </View>

          {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}
          <View style={{ marginTop: 16 }}>
            <Button title={loading ? 'Menyimpan...' : 'Simpan Perubahan'} onPress={simpan} disabled={loading} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: 20 },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary, marginBottom: 6 },
  readonly: {
    height: 48, justifyContent: 'center', paddingHorizontal: 14, backgroundColor: '#E9ECF7',
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
  },
  readonlyText: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted },
  hint: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted, marginTop: 6 },
  formError: { fontFamily: fonts.regular, fontSize: 12, color: colors.danger, textAlign: 'center', marginTop: 12 },
});
