import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import { Barang, BARANG, formatRupiah } from '@/data/barang';
import { useFavorit } from '@/context/FavoritContext';
import { colors, fonts, radius } from '@/constants/theme';

export default function Favorit() {
  const { ids, toggle } = useFavorit();

  // Yang terakhir disimpan tampil paling atas
  const daftar = [...ids]
    .reverse()
    .map((id) => BARANG.find((b) => b.id === id))
    .filter((b): b is Barang => !!b);

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorit</Text>
        {daftar.length > 0 ? <Text style={styles.count}>{daftar.length} barang</Text> : null}
      </View>

      <FlatList
        data={daftar}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="heart-outline"
            title="Belum ada favorit"
            text="Ketuk ikon hati pada barang yang kamu suka, nanti muncul di sini."
            actionLabel="Cari Barang"
            onAction={() => router.push('/barang')}
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => router.push({ pathname: '/barang/[id]', params: { id: item.id } })}
          >
            <View style={styles.thumb}>
              <Ionicons name={item.ikon} size={34} color={colors.primary} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.nama} numberOfLines={2}>{item.nama}</Text>
              <Text style={styles.harga}>
                Rp {formatRupiah(item.harga)}
                <Text style={styles.per}>/hari</Text>
              </Text>
              <View style={styles.footer}>
                <View style={[styles.badge, !item.tersedia && styles.badgeOff]}>
                  <Text style={[styles.badgeText, !item.tersedia && styles.badgeTextOff]}>
                    {item.tersedia ? 'Tersedia' : 'Disewa'}
                  </Text>
                </View>
                <TouchableOpacity
                  style={[styles.bookBtn, !item.tersedia && { opacity: 0.4 }]}
                  disabled={!item.tersedia}
                  onPress={() => router.push({ pathname: '/booking/[id]', params: { id: item.id } })}
                >
                  <Text style={styles.bookText}>Booking</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.heart} onPress={() => toggle(item.id)} hitSlop={8}>
              <Ionicons name="heart" size={20} color={colors.danger} />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16 },
  title: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary },
  count: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  list: { paddingHorizontal: 20, paddingBottom: 24, gap: 12 },
  card: {
    flexDirection: 'row', gap: 12, backgroundColor: colors.surface, borderRadius: radius.lg,
    borderWidth: 1, borderColor: colors.border, padding: 10,
  },
  thumb: {
    width: 84, height: 84, borderRadius: radius.md, backgroundColor: '#E6EAFA',
    alignItems: 'center', justifyContent: 'center',
  },
  nama: { fontFamily: fonts.medium, fontSize: 13, color: colors.text, paddingRight: 24 },
  harga: { fontFamily: fonts.bold, fontSize: 13, color: colors.primary, marginTop: 2 },
  per: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  badge: { backgroundColor: '#DDF3E4', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  badgeOff: { backgroundColor: '#F1E3E3' },
  badgeText: { fontFamily: fonts.medium, fontSize: 10, color: '#2E8B57' },
  badgeTextOff: { color: colors.danger },
  bookBtn: { backgroundColor: colors.primary, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 6 },
  bookText: { fontFamily: fonts.semibold, fontSize: 11, color: '#fff' },
  heart: { position: 'absolute', top: 10, right: 10 },
});
