import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Header from '@/components/Header';
import Button from '@/components/Button';
import { INFO_STATUS } from '@/components/StatusBadge';
import { BARANG, formatRupiah } from '@/data/barang';
import { ALUR_STATUS, useBooking } from '@/context/BookingContext';
import { useChat } from '@/context/ChatContext';
import { konfirmasi, info } from '@/utils/dialog';
import { tambahHari, formatTanggalLengkap } from '@/utils/tanggal';
import { colors, fonts, radius } from '@/constants/theme';

export default function DetailAktivitas() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings, ubahStatus } = useBooking();
  const insets = useSafeAreaInsets();
  const { bukaPercakapan } = useChat();

  const booking = bookings.find((b) => b.id === id);
  const barang = BARANG.find((b) => b.id === booking?.barangId);

  if (!booking || !barang) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <Header title="Detail Aktivitas" />
        <Text style={styles.kosong}>Aktivitas tidak ditemukan.</Text>
      </SafeAreaView>
    );
  }

  const info = INFO_STATUS[booking.status];
  const idx = ALUR_STATUS.indexOf(booking.status);
  const berikut = idx >= 0 && idx < ALUR_STATUS.length - 1 ? ALUR_STATUS[idx + 1] : null;
  const mulai = new Date(booking.mulai);
  const inisial = barang.pemilik.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase();

  const baris = [
    { label: 'ID Pengajuan', value: booking.id },
    { label: 'Mulai sewa', value: formatTanggalLengkap(mulai) },
    { label: 'Dikembalikan', value: formatTanggalLengkap(tambahHari(mulai, booking.durasi)) },
    { label: 'Durasi', value: `${booking.durasi} hari` },
    { label: 'Jumlah', value: `${booking.jumlah} barang` },
    { label: 'Total', value: `Rp ${formatRupiah(booking.total)}`, tebal: true },
  ];

  const batalkan = () =>
    konfirmasi('Batalkan pengajuan sewa ini?', 'Ya, batalkan', () => ubahStatus(booking.id, 'Dibatalkan'));

  const belumTersedia = (nama: string) => info(nama, `Fitur ${nama.toLowerCase()} belum tersedia.`);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header title="Detail Aktivitas" />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.statusCard}>
          <View style={[styles.statusIcon, { backgroundColor: info.bg }]}>
            <Ionicons name={info.ikon} size={26} color={info.fg} />
          </View>
          <Text style={[styles.statusNama, { color: info.fg }]}>{booking.status}</Text>
          <Text style={styles.statusPesan}>{info.pesan}</Text>

          {idx >= 0 ? (
            <View style={styles.progress}>
              {ALUR_STATUS.map((langkah, i) => (
                <View key={langkah} style={styles.langkah}>
                  {i > 0 ? (
                    <View style={[styles.garis, { backgroundColor: i <= idx ? colors.primary : colors.border }]} />
                  ) : null}
                  <View style={[styles.dot, i <= idx && styles.dotAktif]}>
                    {i <= idx ? <Ionicons name="checkmark" size={12} color="#fff" /> : null}
                  </View>
                  <Text style={[styles.langkahText, i <= idx && styles.langkahTextAktif]}>{langkah}</Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>

        <TouchableOpacity
          style={styles.itemCard}
          activeOpacity={0.9}
          onPress={() => router.push({ pathname: '/barang/[id]', params: { id: barang.id } })}
        >
          <View style={styles.thumb}>
            <Ionicons name={barang.ikon} size={28} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemNama} numberOfLines={2}>{barang.nama}</Text>
            <Text style={styles.itemHarga}>Rp {formatRupiah(barang.harga)}/hari</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={colors.muted} />
        </TouchableOpacity>

        <Text style={styles.section}>Informasi Penyewaan</Text>
        <View style={styles.card}>
          {baris.map((r, i) => (
            <View key={r.label} style={[styles.row, i > 0 && styles.rowBorder]}>
              <Text style={styles.rowLabel}>{r.label}</Text>
              <Text style={[styles.rowValue, r.tebal && styles.rowValueTebal]}>{r.value}</Text>
            </View>
          ))}
          {booking.catatan ? (
            <View style={[styles.row, styles.rowBorder]}>
              <Text style={styles.rowLabel}>Catatan</Text>
              <Text style={styles.rowValue}>{booking.catatan}</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.section}>Informasi Pemilik</Text>
        <View style={styles.owner}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{inisial}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.ownerNama}>{barang.pemilik}</Text>
            <Text style={styles.ownerSub}>Pemilik barang</Text>
          </View>
          <TouchableOpacity style={styles.ownerBtn} onPress={() => {
              const cid = bukaPercakapan(barang.pemilik, barang.id);
              router.push({ pathname: '/chat/[id]', params: { id: cid } });
            }}>
            <Ionicons name="chatbubble-ellipses-outline" size={18} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.ownerBtn} onPress={() => belumTersedia('Telepon')}>
            <Ionicons name="call-outline" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {berikut ? (
          <View style={styles.demo}>
            <Text style={styles.demoTitle}>Mode demo</Text>
            <Text style={styles.demoText}>
              Belum ada backend, jadi status diubah manual untuk mencoba alur dan notifikasi.
            </Text>
            <TouchableOpacity style={styles.demoBtn} onPress={() => ubahStatus(booking.id, berikut)}>
              <Text style={styles.demoBtnText}>Ubah status ke "{berikut}"</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>

      {booking.status === 'Menunggu' ? (
        <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
          <Button title="Batalkan Pengajuan" variant="outline" onPress={batalkan} />
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  kosong: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 40 },
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  statusCard: {
    backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border,
    padding: 18, alignItems: 'center',
  },
  statusIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  statusNama: { fontFamily: fonts.bold, fontSize: 16, marginTop: 10 },
  statusPesan: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, color: colors.muted, textAlign: 'center', marginTop: 4 },
  progress: { flexDirection: 'row', alignSelf: 'stretch', marginTop: 18 },
  langkah: { flex: 1, alignItems: 'center' },
  garis: { position: 'absolute', top: 10, left: '-50%', width: '100%', height: 2 },
  dot: {
    width: 22, height: 22, borderRadius: 11, backgroundColor: colors.surface, borderWidth: 2,
    borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  dotAktif: { backgroundColor: colors.primary, borderColor: colors.primary },
  langkahText: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted, marginTop: 6 },
  langkahTextAktif: { fontFamily: fonts.medium, color: colors.primary },
  itemCard: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12, marginTop: 14,
  },
  thumb: {
    width: 52, height: 52, borderRadius: radius.sm, backgroundColor: '#E6EAFA',
    alignItems: 'center', justifyContent: 'center',
  },
  itemNama: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  itemHarga: { fontFamily: fonts.bold, fontSize: 12, color: colors.primary, marginTop: 2 },
  section: { fontFamily: fonts.semibold, fontSize: 14, color: colors.primary, marginTop: 20, marginBottom: 8 },
  card: {
    backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1,
    borderColor: colors.border, paddingHorizontal: 16,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 16, paddingVertical: 11 },
  rowBorder: { borderTopWidth: 1, borderTopColor: colors.border },
  rowLabel: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  rowValue: { flex: 1, textAlign: 'right', fontFamily: fonts.medium, fontSize: 12, color: colors.text },
  rowValueTebal: { fontFamily: fonts.bold, color: colors.primary },
  owner: {
    flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.surface,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fonts.semibold, fontSize: 13, color: '#fff' },
  ownerNama: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  ownerSub: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  ownerBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.infoBg, alignItems: 'center', justifyContent: 'center' },
  demo: {
    marginTop: 22, borderRadius: radius.md, borderWidth: 1, borderStyle: 'dashed',
    borderColor: colors.placeholder, padding: 14,
  },
  demoTitle: { fontFamily: fonts.semibold, fontSize: 12, color: colors.muted },
  demoText: { fontFamily: fonts.regular, fontSize: 11, lineHeight: 17, color: colors.muted, marginTop: 2 },
  demoBtn: { alignSelf: 'flex-start', backgroundColor: colors.infoBg, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, marginTop: 10 },
  demoBtnText: { fontFamily: fonts.semibold, fontSize: 11, color: colors.primary },
  bar: {
    paddingHorizontal: 20, paddingTop: 12, backgroundColor: colors.surface,
    borderTopWidth: 1, borderTopColor: colors.border,
  },
});
