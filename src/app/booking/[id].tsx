import { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet,
  KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Header from '@/components/Header';
import Button from '@/components/Button';
import Stepper from '@/components/Stepper';
import { BARANG, formatRupiah } from '@/data/barang';
import { useBooking } from '@/context/BookingContext';
import { awalHari, tambahHari, namaHari, namaBulan, formatTanggalLengkap } from '@/utils/tanggal';
import { colors, fonts, radius } from '@/constants/theme';

const opsiTanggal = Array.from({ length: 14 }, (_, i) => tambahHari(awalHari(), i));

export default function AjukanBooking() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tambah } = useBooking();
  const insets = useSafeAreaInsets();
  const item = BARANG.find((b) => b.id === id);

  const [idxMulai, setIdxMulai] = useState(0);
  const [durasi, setDurasi] = useState(1);
  const [jumlah, setJumlah] = useState(1);
  const [catatan, setCatatan] = useState('');

  if (!item) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <Header title="Ajukan Booking" />
        <Text style={styles.kosong}>Barang tidak ditemukan.</Text>
      </SafeAreaView>
    );
  }

  const mulai = opsiTanggal[idxMulai];
  const kembali = tambahHari(mulai, durasi);
  const total = item.harga * durasi * jumlah;

  const kirim = () => {
    const b = tambah({
      barangId: item.id,
      mulai: mulai.getTime(),
      durasi,
      jumlah,
      catatan: catatan.trim(),
      total,
    });
    router.replace({ pathname: '/booking/berhasil', params: { id: b.id } });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header title="Ajukan Booking" />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scroll}>
          <View style={styles.itemCard}>
            <View style={styles.thumb}>
              <Ionicons name={item.ikon} size={30} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemNama} numberOfLines={2}>{item.nama}</Text>
              <Text style={styles.itemHarga}>Rp {formatRupiah(item.harga)}/hari</Text>
            </View>
          </View>

          <Text style={styles.label}>Tanggal Mulai</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tanggalRow}>
            {opsiTanggal.map((d, i) => {
              const aktif = i === idxMulai;
              return (
                <TouchableOpacity
                  key={d.getTime()}
                  style={[styles.tanggal, aktif && styles.tanggalAktif]}
                  onPress={() => setIdxMulai(i)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.tHari, aktif && styles.tTextAktif]}>{i === 0 ? 'Hari ini' : namaHari(d)}</Text>
                  <Text style={[styles.tTanggal, aktif && styles.tTextAktif]}>{d.getDate()}</Text>
                  <Text style={[styles.tBulan, aktif && styles.tTextAktif]}>{namaBulan(d)}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.label}>Durasi Sewa</Text>
              <Text style={styles.hint}>Dikembalikan {formatTanggalLengkap(kembali)}</Text>
            </View>
            <Stepper value={durasi} min={1} max={30} satuan="hari" onChange={setDurasi} />
          </View>

          <View style={styles.rowBetween}>
            <Text style={styles.label}>Jumlah Barang</Text>
            <Stepper value={jumlah} min={1} max={5} onChange={setJumlah} />
          </View>

          <Text style={styles.label}>Catatan untuk Pemilik</Text>
          <TextInput
            style={styles.catatan}
            value={catatan}
            onChangeText={setCatatan}
            placeholder="Contoh: Diambil sore hari, mohon siapkan charger"
            placeholderTextColor={colors.placeholder}
            multiline
            textAlignVertical="top"
          />

          <View style={styles.ringkasan}>
            <Text style={styles.ringkasanTitle}>Rincian Biaya</Text>
            <View style={styles.rincian}>
              <Text style={styles.rincianLabel}>
                Rp {formatRupiah(item.harga)} x {durasi} hari x {jumlah} barang
              </Text>
              <Text style={styles.rincianValue}>Rp {formatRupiah(total)}</Text>
            </View>
            <View style={styles.garis} />
            <View style={styles.rincian}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>Rp {formatRupiah(total)}</Text>
            </View>
          </View>

          <View style={styles.note}>
            <Ionicons name="information-circle" size={18} color={colors.primary} />
            <Text style={styles.noteText}>
              Pengajuan dikirim ke pemilik dulu. Kamu akan melihat statusnya di menu Aktivitas.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
        <View>
          <Text style={styles.barLabel}>Total</Text>
          <Text style={styles.barTotal}>Rp {formatRupiah(total)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Button title="Kirim Pengajuan" onPress={kirim} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  kosong: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 40 },
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  itemCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12,
  },
  thumb: {
    width: 56, height: 56, borderRadius: radius.sm, backgroundColor: '#E6EAFA',
    alignItems: 'center', justifyContent: 'center',
  },
  itemNama: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  itemHarga: { fontFamily: fonts.bold, fontSize: 13, color: colors.primary, marginTop: 2 },
  label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary, marginTop: 20, marginBottom: 8 },
  hint: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted, marginTop: -4 },
  tanggalRow: { gap: 8 },
  tanggal: {
    width: 62, paddingVertical: 10, borderRadius: radius.md, backgroundColor: colors.surface,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center',
  },
  tanggalAktif: { backgroundColor: colors.primary, borderColor: colors.primary },
  tHari: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted },
  tTanggal: { fontFamily: fonts.bold, fontSize: 18, color: colors.text, marginVertical: 2 },
  tBulan: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted },
  tTextAktif: { color: '#fff' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  catatan: {
    height: 84, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1,
    borderColor: colors.border, padding: 12, fontFamily: fonts.regular, fontSize: 12, color: colors.text,
  },
  ringkasan: {
    backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1,
    borderColor: colors.border, padding: 14, marginTop: 20,
  },
  ringkasanTitle: { fontFamily: fonts.semibold, fontSize: 13, color: colors.primary, marginBottom: 10 },
  rincian: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  rincianLabel: { flex: 1, fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  rincianValue: { fontFamily: fonts.medium, fontSize: 12, color: colors.text },
  garis: { height: 1, backgroundColor: colors.border, marginVertical: 10 },
  totalLabel: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  totalValue: { fontFamily: fonts.bold, fontSize: 14, color: colors.primary },
  note: {
    flexDirection: 'row', gap: 8, backgroundColor: colors.infoBg, borderRadius: radius.sm,
    padding: 12, marginTop: 16, alignItems: 'flex-start',
  },
  noteText: { flex: 1, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17, color: colors.muted },
  bar: {
    flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 20, paddingTop: 12,
    backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border,
  },
  barLabel: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  barTotal: { fontFamily: fonts.bold, fontSize: 15, color: colors.primary },
});
