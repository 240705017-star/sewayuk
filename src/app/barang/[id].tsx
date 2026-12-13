import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import Header from '@/components/Header';
import Button from '@/components/Button';
import { BARANG, KATEGORI, formatRupiah } from '@/data/barang';
import { useFavorit } from '@/context/FavoritContext';
import { useChat } from '@/context/ChatContext';
import { colors, fonts, radius } from '@/constants/theme';

export default function DetailBarang() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isFavorit, toggle } = useFavorit();
  const insets = useSafeAreaInsets();
  const { bukaPercakapan } = useChat();
  const item = BARANG.find((b) => b.id === id);

  if (!item) {
    return (
      <SafeAreaView style={styles.screen} edges={['top']}>
        <Header title="Detail Barang" />
        <Text style={styles.kosong}>Barang tidak ditemukan.</Text>
      </SafeAreaView>
    );
  }

  const fav = isFavorit(item.id);
  const kategori = KATEGORI.find((k) => k.slug === item.kategori);
  const inisial = item.pemilik.split(' ').map((s) => s[0]).slice(0, 2).join('').toUpperCase();

  const bukaChat = () => {
    const cid = bukaPercakapan(item.pemilik, item.id);
    router.push({ pathname: '/chat/[id]', params: { id: cid } });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Header
        title="Detail Barang"
        right={
          <TouchableOpacity onPress={() => toggle(item.id)} hitSlop={8}>
            <Ionicons name={fav ? 'heart' : 'heart-outline'} size={24} color={fav ? colors.danger : colors.primary} />
          </TouchableOpacity>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        {/* Ganti dengan <Image> kalau sudah punya foto barang */}
        <View style={styles.hero}>
          {item.foto ? (
            <Image source={{ uri: item.foto }} style={styles.heroFoto} />
          ) : (
            <Ionicons name={item.ikon} size={96} color={colors.primary} />
          )}
        </View>

        <Text style={styles.nama}>{item.nama}</Text>
        <View style={styles.hargaRow}>
          <Text style={styles.harga}>
            Rp {formatRupiah(item.harga)}
            <Text style={styles.per}>/hari</Text>
          </Text>
          <View style={[styles.badge, !item.tersedia && styles.badgeOff]}>
            <Text style={[styles.badgeText, !item.tersedia && styles.badgeTextOff]}>
              {item.tersedia ? 'Tersedia' : 'Sedang disewa'}
            </Text>
          </View>
        </View>

        <View style={styles.owner}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{inisial}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.ownerName}>{item.pemilik}</Text>
            <Text style={styles.ownerSub}>Pemilik barang</Text>
          </View>
          <TouchableOpacity
            style={styles.ownerChat}
            onPress={bukaChat}
          >
            <Ionicons name="chatbubble-ellipses-outline" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Kategori</Text>
            <Text style={styles.infoValue}>{kategori?.nama ?? '-'}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Jarak</Text>
            <Text style={styles.infoValue}>{item.jarak}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Status</Text>
            <Text style={styles.infoValue}>{item.tersedia ? 'Tersedia' : 'Disewa'}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Deskripsi</Text>
        <Text style={styles.desc}>{item.deskripsi}</Text>

        <View style={styles.note}>
          <Ionicons name="information-circle" size={18} color={colors.primary} />
          <Text style={styles.noteText}>
            Barang dikembalikan sesuai jadwal sewa. Kerusakan atau kehilangan selama masa sewa menjadi tanggung jawab penyewa.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.bar, { paddingBottom: insets.bottom + 12 }]}>
        <View style={{ flex: 1 }}>
          <Button
            title="Chat"
            variant="outline"
            disabled={!!item.milikSaya}
            icon="chatbubble-outline"
            onPress={bukaChat}
          />
        </View>
        <View style={{ flex: 1.4 }}>
          <Button
            title={item.milikSaya ? 'Barang Milikmu' : item.tersedia ? 'Booking' : 'Sedang Disewa'}
            disabled={!item.tersedia || !!item.milikSaya}
            onPress={() => router.push({ pathname: '/booking/[id]', params: { id: item.id } })}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  kosong: { fontFamily: fonts.regular, fontSize: 13, color: colors.muted, textAlign: 'center', marginTop: 40 },
  scroll: { paddingHorizontal: 20, paddingBottom: 24 },
  hero: {
    height: 220, borderRadius: radius.lg, backgroundColor: '#DDE3FA',
    alignItems: 'center', justifyContent: 'center',
  },
  heroFoto: { width: '100%', height: '100%', borderRadius: radius.lg },
  nama: { fontFamily: fonts.bold, fontSize: 18, color: colors.text, marginTop: 16 },
  hargaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  harga: { fontFamily: fonts.bold, fontSize: 18, color: colors.primary },
  per: { fontFamily: fonts.regular, fontSize: 12, color: colors.muted },
  badge: { backgroundColor: '#DDF3E4', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  badgeOff: { backgroundColor: '#F1E3E3' },
  badgeText: { fontFamily: fonts.medium, fontSize: 11, color: '#2E8B57' },
  badgeTextOff: { color: colors.danger },
  owner: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surface,
    borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, padding: 12, marginTop: 16,
  },
  avatar: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.semibold, fontSize: 13, color: '#fff' },
  ownerName: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  ownerSub: { fontFamily: fonts.regular, fontSize: 11, color: colors.muted },
  ownerChat: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: colors.infoBg,
    alignItems: 'center', justifyContent: 'center',
  },
  infoRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  infoItem: {
    flex: 1, backgroundColor: colors.surface, borderRadius: radius.md, borderWidth: 1,
    borderColor: colors.border, padding: 10,
  },
  infoLabel: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted },
  infoValue: { fontFamily: fonts.semibold, fontSize: 12, color: colors.text, marginTop: 2 },
  sectionTitle: { fontFamily: fonts.semibold, fontSize: 14, color: colors.primary, marginTop: 20 },
  desc: { fontFamily: fonts.regular, fontSize: 12, lineHeight: 19, color: colors.muted, marginTop: 6 },
  note: {
    flexDirection: 'row', gap: 8, backgroundColor: colors.infoBg, borderRadius: radius.sm,
    padding: 12, marginTop: 18, alignItems: 'flex-start',
  },
  noteText: { flex: 1, fontFamily: fonts.regular, fontSize: 11, lineHeight: 17, color: colors.muted },
  bar: {
    flexDirection: 'row', gap: 12, paddingHorizontal: 20, paddingTop: 12,
    backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border,
  },
});
