import { View, Text, StyleSheet } from 'react-native';
import { StatusBooking } from '@/context/BookingContext';
import { IconName } from '@/data/barang';
import { fonts } from '@/constants/theme';

export const INFO_STATUS: Record<StatusBooking, { bg: string; fg: string; ikon: IconName; pesan: string }> = {
  Menunggu: { bg: '#FFF1D6', fg: '#B7791F', ikon: 'time', pesan: 'Menunggu konfirmasi dari pemilik barang.' },
  Disetujui: { bg: '#DDE8FF', fg: '#2F5FBF', ikon: 'checkmark-done-circle', pesan: 'Pengajuan disetujui. Hubungi pemilik untuk pengambilan barang.' },
  Berjalan: { bg: '#E3E0FA', fg: '#4B3FB5', ikon: 'play-circle', pesan: 'Barang sedang kamu sewa. Kembalikan sesuai jadwal.' },
  Selesai: { bg: '#DDF3E4', fg: '#2E8B57', ikon: 'flag', pesan: 'Sewa selesai. Terima kasih sudah menyewa!' },
  Ditolak: { bg: '#F6DEDE', fg: '#D64545', ikon: 'close-circle', pesan: 'Pemilik tidak dapat menerima pengajuan ini.' },
  Dibatalkan: { bg: '#F6DEDE', fg: '#D64545', ikon: 'close-circle', pesan: 'Kamu membatalkan pengajuan ini.' },
};

export default function StatusBadge({ status }: { status: StatusBooking }) {
  const w = INFO_STATUS[status];
  return (
    <View style={[styles.badge, { backgroundColor: w.bg }]}>
      <Text style={[styles.text, { color: w.fg }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 3 },
  text: { fontFamily: fonts.medium, fontSize: 10 },
});
