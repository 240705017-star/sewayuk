import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Button from '@/components/Button';
import { BARANG, formatRupiah } from '@/data/barang';
import { useBooking } from '@/context/BookingContext';
import { tambahHari, formatTanggalLengkap } from '@/utils/tanggal';
import { colors, fonts, radius } from '@/constants/theme';

export default function PengajuanBerhasil() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings } = useBooking();
  const booking = bookings.find((b) => b.id === id);
  const item = BARANG.find((b) => b.id === booking?.barangId);

  const baris = booking && item
    ? [
        { label: 'Barang', value: item.nama },
        { label: 'Mulai sewa', value: formatTanggalLengkap(new Date(booking.mulai)) },
        { label: 'Dikembalikan', value: formatTanggalLengkap(tambahHari(new Date(booking.mulai), booking.durasi)) },
        { label: 'Durasi', value: `${booking.durasi} hari` },
        { label: 'Jumlah', value: `${booking.jumlah} barang` },
        { label: 'Total', value: `Rp ${formatRupiah(booking.total)}`, tebal: true },
        { label: 'ID Pengajuan', value: booking.id },
        { label: 'Status', value: booking.status },
      ]
    : [];

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.ring}>
          <View style={styles.check}>
            <Ionicons name="checkmark" size={44} color="#fff" />
          </View>
        </View>

        <Text style={styles.title}>Pengajuan Berhasil!</Text>
        <Text style={styles.sub}>
          Pengajuan sewa kamu sudah dikirim ke {item?.pemilik ?? 'pemilik'}. Tunggu konfirmasi ya.
        </Text>

        {baris.length > 0 ? (
          <View style={styles.card}>
            {baris.map((r, i) => (
              <View key={r.label} style={[styles.row, i > 0 && styles.rowBorder]}>
                <Text style={styles.rowLabel}>{r.label}</Text>
                <Text style={[styles.rowValue, r.tebal && styles.rowValueTebal]}>{r.value}</Text>
              </View>
            ))}
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.actions}>
        <Button title="Lihat Aktivitas" onPress={() => router.replace('/(tabs)/aktivitas')} />
        <Button title="Kembali ke Home" variant="outline" onPress={() => router.replace('/(tabs)/home')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 24, paddingTop: 48, paddingBottom: 16, alignItems: 'center' },
  ring: {
    width: 120, height: 120, borderRadius: 60, backgroundColor: '#DDE3FA',
    alignItems: 'center', justifyContent: 'center',
  },
  check: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary, marginTop: 22 },
  sub: {
    fontFamily: fonts.regular, fontSize: 12, lineHeight: 19, color: colors.muted,
    textAlign: 'center', marginTop: 6, maxWidth: 280,
  },
  card: {
    alignSelf: 'stretch', backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16, marginTop: 24,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 11 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  rowLabel: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  rowValue: { flex: 1, textAlign: 'right', fontFamily: fonts.medium, fontSize: 12, color: colors.text },
  rowValueTebal: { fontFamily: fonts.bold, color: colors.primary },
  actions: { gap: 12, paddingHorizontal: 24, paddingBottom: 16 },
});
