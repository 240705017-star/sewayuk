import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Header from '@/components/Header';
import EmptyState from '@/components/EmptyState';
import { useBooking } from '@/context/BookingContext';
import { waktuRelatif } from '@/utils/tanggal';
import { colors, fonts, radius } from '@/constants/theme';

export default function Notifikasi() {
  const { notifikasi, belumDibaca, tandaiDibaca, tandaiSemuaDibaca } = useBooking();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header title="Notifikasi" />

      {belumDibaca > 0 ? (
        <TouchableOpacity style={styles.bacaSemua} onPress={tandaiSemuaDibaca}>
          <Text style={styles.bacaSemuaText}>Tandai semua dibaca ({belumDibaca})</Text>
        </TouchableOpacity>
      ) : null}

      <FlatList
        data={notifikasi}
        keyExtractor={(n) => n.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="notifications-outline"
            title="Belum ada notifikasi"
            text="Kabar tentang pengajuan sewamu akan muncul di sini."
          />
        }
        renderItem={({ item: n }) => (
          <TouchableOpacity
            style={[styles.card, !n.dibaca && styles.cardBaru]}
            activeOpacity={0.9}
            onPress={() => {
              tandaiDibaca(n.id);
              router.push({ pathname: '/aktivitas/[id]', params: { id: n.bookingId } });
            }}
          >
            <View style={styles.icon}>
              <Ionicons name={n.ikon} size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.judul}>{n.judul}</Text>
              <Text style={styles.isi}>{n.isi}</Text>
              <Text style={styles.waktu}>{waktuRelatif(n.waktu)}</Text>
            </View>
            {!n.dibaca ? <View style={styles.dot} /> : null}
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  bacaSemua: { alignSelf: 'flex-end', paddingHorizontal: 20, paddingBottom: 8 },
  bacaSemuaText: { fontFamily: fonts.medium, fontSize: 12, color: colors.primary },
  list: { paddingHorizontal: 20, paddingBottom: 24, gap: 10 },
  card: {
    flexDirection: 'row', gap: 12, backgroundColor: colors.surface, borderRadius: radius.md,
    borderWidth: 1, borderColor: colors.border, padding: 14,
  },
  cardBaru: { borderColor: '#B9C5EE', backgroundColor: '#F7F8FF' },
  icon: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.infoBg,
    alignItems: 'center', justifyContent: 'center',
  },
  judul: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  isi: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 18, color: colors.muted, marginTop: 2 },
  waktu: { fontFamily: fonts.regular, fontSize: 10, color: colors.placeholder, marginTop: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.danger, marginTop: 4 },
});
