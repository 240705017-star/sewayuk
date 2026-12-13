import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Barang, formatRupiah } from '@/data/barang';
import { useFavorit } from '@/context/FavoritContext';
import { colors, fonts, radius } from '@/constants/theme';

type Props = { item: Barang; width?: number };

export default function CardBarang({ item, width }: Props) {
  const { isFavorit, toggle } = useFavorit();
  const fav = isFavorit(item.id);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={[styles.card, width ? { width } : null]}
      onPress={() => router.push({ pathname: '/barang/[id]', params: { id: item.id } })}
    >
      {/* Ganti dengan <Image> kalau sudah punya foto barang */}
      <View style={styles.thumb}>
        {item.foto ? (
          <Image source={{ uri: item.foto }} style={styles.foto} />
        ) : (
          <Ionicons name={item.ikon} size={44} color={colors.primary} />
        )}
        <TouchableOpacity style={styles.heart} onPress={() => toggle(item.id)} hitSlop={8}>
          <Ionicons name={fav ? 'heart' : 'heart-outline'} size={16} color={fav ? colors.danger : colors.muted} />
        </TouchableOpacity>
      </View>

      <Text style={styles.nama} numberOfLines={2}>{item.nama}</Text>
      <Text style={styles.harga}>
        Rp {formatRupiah(item.harga)}
        <Text style={styles.per}>/hari</Text>
      </Text>

      <View style={styles.row}>
        <View style={[styles.badge, !item.tersedia && styles.badgeOff]}>
          <Text style={[styles.badgeText, !item.tersedia && styles.badgeTextOff]}>
            {item.tersedia ? 'Tersedia' : 'Disewa'}
          </Text>
        </View>
        <Text style={styles.jarak}>{item.jarak}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface, borderRadius: radius.lg, padding: 10,
    borderWidth: 1, borderColor: colors.border,
  },
  thumb: {
    height: 104, borderRadius: radius.md, backgroundColor: '#E6EAFA',
    alignItems: 'center', justifyContent: 'center', marginBottom: 10,
  },
  foto: { width: '100%', height: '100%', borderRadius: radius.md },
  heart: {
    position: 'absolute', top: 6, right: 6, width: 28, height: 28, borderRadius: 14,
    backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center',
  },
  nama: { fontFamily: fonts.medium, fontSize: 12, color: colors.text, minHeight: 34 },
  harga: { fontFamily: fonts.bold, fontSize: 13, color: colors.primary, marginTop: 2 },
  per: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  badge: { backgroundColor: '#DDF3E4', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  badgeOff: { backgroundColor: '#F1E3E3' },
  badgeText: { fontFamily: fonts.medium, fontSize: 10, color: '#2E8B57' },
  badgeTextOff: { color: colors.danger },
  jarak: { fontFamily: fonts.regular, fontSize: 10, color: colors.muted },
});
