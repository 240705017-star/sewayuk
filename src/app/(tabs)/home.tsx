import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import Logo from '@/components/Logo';
import SearchBar from '@/components/SearchBar';
import CardBarang from '@/components/CardBarang';
import { BARANG, KATEGORI } from '@/data/barang';
import { useBooking } from '@/context/BookingContext';
import { useChat } from '@/context/ChatContext';
import { colors, fonts, radius } from '@/constants/theme';

export default function Home() {
  const populer = BARANG.filter((b) => b.populer);
  const { belumDibaca } = useBooking();
  const { totalBelumDibaca } = useChat();

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Logo size={34} nameSize={18} />
          <View style={styles.actions}>
            <TouchableOpacity style={styles.bell} onPress={() => router.push('/chat')}>
              <Ionicons name="chatbubble-ellipses-outline" size={20} color={colors.primary} />
              {totalBelumDibaca > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{totalBelumDibaca > 9 ? '9+' : totalBelumDibaca}</Text>
                </View>
              ) : null}
            </TouchableOpacity>
            <TouchableOpacity style={styles.bell} onPress={() => router.push('/notifikasi')}>
              <Ionicons name="notifications-outline" size={20} color={colors.primary} />
              {belumDibaca > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{belumDibaca > 9 ? '9+' : belumDibaca}</Text>
                </View>
              ) : null}
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.pad}>
          <SearchBar onPress={() => router.push('/barang')} />
        </View>

        <View style={[styles.pad, { marginTop: 16 }]}>
          <View style={styles.banner}>
            <View style={{ flex: 1 }}>
              <Text style={styles.bannerTitle}>Butuh barang untuk sementara?</Text>
              <Text style={styles.bannerSub}>Temukan barang sewa terdekat dari sekitarmu.</Text>
              <TouchableOpacity style={styles.bannerBtn} onPress={() => router.push('/barang')}>
                <Text style={styles.bannerBtnText}>Cari Barang</Text>
              </TouchableOpacity>
            </View>
            <Ionicons name="cube-outline" size={80} color="rgba(255,255,255,0.22)" />
          </View>
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Kategori</Text>
          <TouchableOpacity onPress={() => router.push('/barang')}>
            <Text style={styles.link}>Lihat Semua</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.pad, styles.kategoriRow]}>
          {KATEGORI.map((k) => (
            <TouchableOpacity
              key={k.slug}
              style={styles.kategoriItem}
              onPress={() => router.push({ pathname: '/kategori/[slug]', params: { slug: k.slug } })}
            >
              <View style={styles.kategoriIcon}>
                <Ionicons name={k.ikon} size={24} color={colors.primary} />
              </View>
              <Text style={styles.kategoriLabel}>{k.nama}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Populer Disewa</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.populerRow}>
          {populer.map((item) => (
            <CardBarang key={item.id} item={item} width={160} />
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingBottom: 24 },
  pad: { paddingHorizontal: 20 },
  actions: { flexDirection: 'row', gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 14 },
  bell: {
    width: 38, height: 38, borderRadius: 19, backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border,
  },
  badge: {
    position: 'absolute', top: -4, right: -4, minWidth: 18, height: 18, borderRadius: 9,
    backgroundColor: colors.danger, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
  },
  badgeText: { fontFamily: fonts.semibold, fontSize: 10, color: '#fff' },
  banner: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primary,
    borderRadius: radius.lg, padding: 18, overflow: 'hidden',
  },
  bannerTitle: { fontFamily: fonts.bold, fontSize: 15, color: '#fff' },
  bannerSub: { fontFamily: fonts.regular, fontSize: 11, color: '#C9D3EE', marginTop: 4, maxWidth: 190 },
  bannerBtn: {
    alignSelf: 'flex-start', backgroundColor: '#fff', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 8, marginTop: 12,
  },
  bannerBtnText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.primary },
  sectionHead: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, marginTop: 22, marginBottom: 12,
  },
  sectionTitle: { fontFamily: fonts.semibold, fontSize: 15, color: colors.primary },
  link: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted },
  kategoriRow: { flexDirection: 'row', justifyContent: 'space-between' },
  kategoriItem: { alignItems: 'center', gap: 6, width: 68 },
  kategoriIcon: {
    width: 60, height: 60, borderRadius: radius.lg, backgroundColor: colors.surface,
    alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border,
  },
  kategoriLabel: { fontFamily: fonts.medium, fontSize: 11, color: colors.text, textAlign: 'center' },
  populerRow: { paddingHorizontal: 20, gap: 12 },
});
