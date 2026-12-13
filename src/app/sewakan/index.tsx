import { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, Image, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import Header from '@/components/Header';
import Input from '@/components/Input';
import Button from '@/components/Button';
import { KATEGORI, formatRupiah } from '@/data/barang';
import { useAuth } from '@/context/AuthContext';
import { useBarangSaya } from '@/context/BarangSayaContext';
import { colors, fonts, radius } from '@/constants/theme';

type Pilihan = { slug: string; nama: string };

function ChipGroup({ data, aktif, onPilih }: { data: Pilihan[]; aktif: string; onPilih: (slug: string) => void }) {
  return (
    <View style={styles.chips}>
      {data.map((d) => (
        <TouchableOpacity
          key={d.slug}
          style={[styles.chip, aktif === d.slug && styles.chipAktif]}
          onPress={() => onPilih(d.slug)}
          activeOpacity={0.8}
        >
          <Text style={[styles.chipText, aktif === d.slug && styles.chipTextAktif]}>{d.nama}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export default function SewakanBarang() {
  const { user } = useAuth();
  const { tambahBarang } = useBarangSaya();
  const insets = useSafeAreaInsets();

  const [foto, setFoto] = useState<string | undefined>();
  const [nama, setNama] = useState('');
  const [kat, setKat] = useState('');
  const [sub, setSub] = useState('');
  const [harga, setHarga] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const kategori = KATEGORI.find((k) => k.slug === kat);
  const subList: Pilihan[] = kategori
    ? [...kategori.sub.filter((s) => s.slug !== 'semua'), { slug: 'lainnya', nama: 'Lainnya' }]
    : [];

  const pilihFoto = async () => {
    const hasil = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });
    if (!hasil.canceled) setFoto(hasil.assets[0].uri);
  };

  const posting = () => {
    const e: Record<string, string> = {};
    const nilaiHarga = parseInt(harga, 10);
    if (!nama.trim()) e.nama = 'Nama barang wajib diisi';
    if (!kat) e.kat = 'Pilih kategori';
    else if (!sub) e.sub = 'Pilih sub kategori';
    if (!nilaiHarga || nilaiHarga < 1000) e.harga = 'Harga minimal Rp 1.000 per hari';
    if (deskripsi.trim().length < 10) e.deskripsi = 'Deskripsi minimal 10 karakter';
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const baru = tambahBarang({
      nama: nama.trim(),
      harga: nilaiHarga,
      kategori: kat,
      sub,
      deskripsi: deskripsi.trim(),
      foto,
      pemilik: user?.nama ?? 'Pengguna SewaYuk',
    });
    router.replace({ pathname: '/sewakan/berhasil', params: { id: baru.id } });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header title="Sewakan Barang" />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
          <Text style={styles.label}>Foto Barang</Text>
          <TouchableOpacity style={styles.fotoBox} activeOpacity={0.8} onPress={pilihFoto}>
            {foto ? (
              <>
                <Image source={{ uri: foto }} style={styles.fotoImg} />
                <View style={styles.gantiFoto}>
                  <Ionicons name="camera-outline" size={14} color="#fff" />
                  <Text style={styles.gantiFotoText}>Ganti</Text>
                </View>
              </>
            ) : (
              <View style={{ alignItems: 'center', gap: 6 }}>
                <Ionicons name="camera-outline" size={32} color={colors.primary} />
                <Text style={styles.fotoText}>Tambah foto barang</Text>
                <Text style={styles.fotoHint}>Opsional, tapi barang berfoto lebih cepat disewa</Text>
              </View>
            )}
          </TouchableOpacity>

          <Text style={styles.judulSeksi}>Informasi Produk</Text>

          <Input label="Nama Barang*" icon="pricetag-outline" value={nama} onChangeText={setNama}
            placeholder="Contoh: Kamera Canon EOS 1500D" autoCapitalize="words" error={errors.nama} />

          <Text style={styles.label}>Kategori*</Text>
          <ChipGroup
            data={KATEGORI.map((k) => ({ slug: k.slug, nama: k.nama }))}
            aktif={kat}
            onPilih={(s) => { setKat(s); setSub(''); }}
          />
          {errors.kat ? <Text style={styles.error}>{errors.kat}</Text> : null}

          {kategori ? (
            <>
              <Text style={styles.label}>Sub Kategori*</Text>
              <ChipGroup data={subList} aktif={sub} onPilih={setSub} />
              {errors.sub ? <Text style={styles.error}>{errors.sub}</Text> : null}
            </>
          ) : null}

          <View style={{ marginTop: 16 }}>
            <Input
              label="Harga Sewa per Hari*"
              icon="cash-outline"
              prefix="Rp"
              value={harga ? formatRupiah(parseInt(harga, 10)) : ''}
              onChangeText={(t) => setHarga(t.replace(/\D/g, ''))}
              placeholder="50.000"
              keyboardType="number-pad"
              error={errors.harga}
            />
          </View>

          <Text style={styles.label}>Deskripsi*</Text>
          <TextInput
            style={[styles.deskripsi, !!errors.deskripsi && { borderColor: colors.danger }]}
            value={deskripsi}
            onChangeText={setDeskripsi}
            placeholder="Jelaskan kondisi, kelengkapan, dan ketentuan sewa barang"
            placeholderTextColor={colors.placeholder}
            multiline
            textAlignVertical="top"
          />
          {errors.deskripsi ? <Text style={styles.error}>{errors.deskripsi}</Text> : null}

          <View style={styles.tips}>
            <Ionicons name="bulb-outline" size={18} color={colors.primary} />
            <Text style={styles.tipsText}>
              Foto yang jelas dan deskripsi yang lengkap membuat barangmu lebih mudah ditemukan dan dipercaya penyewa.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
        <Button title="Posting Barang" onPress={posting} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary, marginTop: 14, marginBottom: 8 },
  judulSeksi: { fontFamily: fonts.bold, fontSize: 15, color: colors.primary, marginTop: 22, marginBottom: 2 },
  fotoBox: {
    height: 170, borderRadius: radius.lg, backgroundColor: colors.surface, borderWidth: 1.5,
    borderStyle: 'dashed', borderColor: '#B9C5EE', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  fotoImg: { width: '100%', height: '100%' },
  gantiFoto: {
    position: 'absolute', right: 10, bottom: 10, flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(0,0,0,0.55)', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 5,
  },
  gantiFotoText: { fontFamily: fonts.medium, fontSize: 11, color: '#fff' },
  fotoText: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary },
  fotoHint: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14, height: 34, borderRadius: 17, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  chipAktif: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted },
  chipTextAktif: { color: '#fff' },
  error: { fontFamily: fonts.regular, fontSize: 11, color: colors.danger, marginTop: 4 },
  deskripsi: {
    height: 110, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1,
    borderColor: colors.border, padding: 12, fontFamily: fonts.regular, fontSize: 12, color: colors.text,
  },
  tips: {
    flexDirection: 'row', gap: 8, backgroundColor: colors.infoBg, borderRadius: radius.sm,
    padding: 12, marginTop: 18, alignItems: 'flex-start',
  },
  tipsText: { flex: 1, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17, color: colors.muted },
  bar: { paddingHorizontal: 20, paddingTop: 12, backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border },
});
